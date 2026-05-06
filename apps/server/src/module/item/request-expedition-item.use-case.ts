import { Knex } from "knex";
import axios from "axios";
import { Item } from "database/schema/item";
import { Stock } from "database/schema/stock";
import { DeliverySchedule } from "database/schema/delivery-schedule";
import { optimizeScheduleBPSO } from "./optimize-schedule-bpso";
import { Point } from "database/schema/point";
import { StockMovement } from "database/schema/stock-movement";
import { db } from "database";
import { ScheduleItem } from "database/schema/schedule-item";

export interface ExpeditionRequestInput {
  weight: number;
  dimension: number;
  originWarehouseId: number;
  destinationWarehouseId: number;
}

export async function requestExpeditionItemUseCase(
  input: ExpeditionRequestInput
) {
  return await db.transaction(async (trx) => {
    const now = new Date();
    const trackingNumber = `TRX-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // 1. Insert Item & Stock Awal (Status: STORED)
    const [newItem]: Item[] = await trx("items").insert({
      trackingNumber,
      weight: input.weight,
      dimension: input.dimension,
      finalWarehouseId: input.destinationWarehouseId,
      createdAt: now,
      updatedAt: now,
    }).returning("*");

    const [newStock]: Stock[] = await trx("stocks").insert({
      warehouseId: input.originWarehouseId,
      itemId: newItem.id,
      quantity: 1,
      status: "stored",
      createdAt: now,
      updatedAt: now,
    }).returning("*");

    // 2. Ambil Estimasi OSRM (Sama seperti sebelumnya)
    const originWh = await trx("warehouses")
      .select("id", db.raw("ST_X(location::geometry) as longitude"), db.raw("ST_Y(location::geometry) as latitude"))
      .where("id", input.originWarehouseId)
      .first() as any as Point;
    const destWh = await trx("warehouses")
      .select("id", db.raw("ST_X(location::geometry) as longitude"), db.raw("ST_Y(location::geometry) as latitude"))
      .where("id", input.destinationWarehouseId)
      .first() as any as Point;

    let osrmDurationSeconds = 86400; // Fallback 1 hari
    try {
      const osrmUrl = `http://router.project-osrm.org/route/v1/driving/${originWh.longitude},${originWh.latitude};${destWh.longitude},${destWh.latitude}?overview=false`;
      const osrmResponse = await axios.get(osrmUrl);
      if (osrmResponse.data.routes?.length > 0) osrmDurationSeconds = osrmResponse.data.routes[0].duration;
    } catch (e) { /* Fallback digunakan */ }

    // 3. Cari Jadwal DRAFT yang ada
    let currentSchedule: DeliverySchedule | undefined | null = await trx("delivery_schedules")
      .where({
        originWarehouseId: input.originWarehouseId,
        destinationWarehouseId: input.destinationWarehouseId,
        status: "DRAFT",
      })
      .first();

    // 4. Proses Ekstraksi Item & Penjadwalan BPSO
    let scheduleAssigned: DeliverySchedule;

    if (currentSchedule) {
      // Ambil item yang sudah terlanjur dijadwalkan di DRAFT ini
      const existingItemsInSchedule: Item[] = await trx("items")
        .join("schedule_items", "items.id", "schedule_items.itemId")
        .where("schedule_items.scheduleId", currentSchedule.id)
        .select("items.*");

      // Gabungkan dengan item baru sebagai kolam kandidat PSO
      const poolCandidates = [...existingItemsInSchedule, newItem];

      // JALANKAN BPSO!
      const optimalItems = optimizeScheduleBPSO(poolCandidates);

      // Cek apakah item baru kita terpilih oleh PSO?
      const isNewItemChosen = optimalItems.some(i => i.id === newItem.id);

      if (isNewItemChosen) {
        // Hapus daftar lama, update dengan daftar optimal yang baru (karena PSO mungkin menukar item lama dengan item baru yang lebih pas)
        await trx("schedule_items").where("scheduleId", currentSchedule.id).del();
        
        const bulkInsertData = optimalItems.map(item => ({
          scheduleId: (currentSchedule!).id,
          itemId: item.id,

        }));
        await trx("schedule_items").insert(bulkInsertData);
        
        scheduleAssigned = currentSchedule;
      } else {
        // PSO menganggap item baru tidak muat/tidak optimal masuk di truk ini.
        // Solusi: Kita harus buat Jadwal DRAFT baru untuk item ini.
        currentSchedule = null; // Paksa masuk ke blok pembuatan jadwal baru di bawah
      }
    }

    // 5. Buat Jadwal Baru (Jika tidak ada DRAFT, atau BPSO menolak item ini di DRAFT saat ini)
    if (!currentSchedule) {
      const departureTime = new Date(now.getTime() + 12 * 60 * 60 * 1000); 
      const estimatedArrivalTime = new Date(departureTime.getTime() + osrmDurationSeconds * 1000);

      const [newSchedule] = await trx("delivery_schedules").insert({
        originWarehouseId: input.originWarehouseId,
        destinationWarehouseId: input.destinationWarehouseId,
        departureTime: departureTime,
        estimatedArrivalTime: estimatedArrivalTime,
        status: "DRAFT",
        createdAt: now,
        updatedAt: now,
      }).returning("*");

      // Langsung masukkan item ke jadwal baru
      await trx("schedule_items").insert({
        scheduleId: newSchedule.id,
        itemId: newItem.id,
        createdAt: now,
      });

      scheduleAssigned = newSchedule;
    }

    // 6. Buat history awal pergerakan stok
    const [newMovement]: StockMovement[] = await trx("stock_movements").insert({
      itemId: newItem.id,
      fromWarehouseId: input.originWarehouseId,
      toWarehouseId: input.destinationWarehouseId,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    }).returning("*");

    return {
      success: true,
      data: {
        item: newItem,
        stock: newStock,
        schedule: scheduleAssigned!,
        movement: newMovement,
      },
    };
  });
}
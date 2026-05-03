import { db } from "database";
import { Warehouse } from "database/schema/warehouse";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";
import { WarehouseWithItems } from "./entity/warehouse-with-items";









export async function getAllWarehousesWithItemUseCase(): Promise<WarehouseWithItems[]> {
  // 1. Query dengan LEFT JOIN menggunakan camelCase sesuai interface
  const rawData = await db("warehouses")
    .leftJoin("stocks", "warehouses.id", "stocks.warehouseId") 
    .leftJoin("items", "stocks.itemId", "items.id")            
    .select(
      // --- Kolom Warehouse ---
      'warehouses.id as w_id',
      'warehouses.name as w_name',
      'warehouses.lastUpdated as w_lastUpdated',
      'warehouses.createdAt as w_createdAt',
      'warehouses.updatedAt as w_updatedAt',
      
      // Ekstraksi Koordinat Spatial (PostGIS)
      db.raw('ST_X(warehouses.location::geometry) as longitude'),
      db.raw('ST_Y(warehouses.location::geometry) as latitude'),

      // --- Kolom Item ---
      'items.id as i_id',
      'items.trackingNumber as i_trackingNumber', // Sesuai dengan interface Anda
      'items.weight as i_weight',
      'items.dimension as i_dimensions',
      'items.createdAt as i_createdAt',
      'items.updatedAt as i_updatedAt'
    );

  // 2. Mengelompokkan (Grouping) data
  const warehouseMap = new Map<number, WarehouseWithItems>();

  for (const row of rawData) {
    const warehouseId = row.w_id as number;

    // Jika warehouse belum ada di Map, buat objek dasarnya
    if (!warehouseMap.has(warehouseId)) {
      warehouseMap.set(warehouseId, {
        id: warehouseId,
        name: row.w_name as string,
        location: [row.latitude as number, row.longitude as number],
        lastUpdated: new Date(row.w_lastUpdated), 
        createdAt: new Date(row.w_createdAt),
        updatedAt: new Date(row.w_updatedAt),
        items: [] 
      });
    }

    // Masukkan item ke dalam array jika i_id tidak null (ada relasi)
    if (row.i_id) {
      warehouseMap.get(warehouseId)!.items.push({
        id: row.i_id as number,
        trackingNumber: row.i_trackingNumber as string,
        weight: row.i_weight as number,
        dimension: row.i_dimensions as number,
        createdAt: new Date(row.i_createdAt),
        updatedAt: new Date(row.i_updatedAt),
        // finalWarehouseId: row.
      });
    }
  }

  // 3. Konversi Map ke Array
  return Array.from(warehouseMap.values());
}


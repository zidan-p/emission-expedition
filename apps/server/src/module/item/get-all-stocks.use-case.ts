import { db } from "database";
import { StockCompleted } from "./entity/stock-completed";








export async function getAllStocksUseCase(){

  // const stocks = await db("stocks").select("*");
   const rawData = await db("stocks")
    .leftJoin("warehouses", "stocks.warehouseId", "warehouses.id") 
    .leftJoin("items", "stocks.itemId", "items.id")            
    .select(

      // -- kolom stock --
      'id',
      'quantity',
      'status',
      'createdAt',
      'updatedAt',

      // --- Kolom Warehouse ---
      'warehouses.id as w_id',
      'warehouses.name as w_name',
      'warehouses.lastUpdated as w_lastUpdated',
      'warehouses.createdAt as w_createdAt',
      'warehouses.updatedAt as w_updatedAt',
      
      // Ekstraksi Koordinat Spatial (PostGIS)
      db.raw('ST_X(warehouses.location::geometry) as w_longitude'),
      db.raw('ST_Y(warehouses.location::geometry) as w_latitude'),

      // --- Kolom Item ---
      'items.id as i_id',
      'items.trackingNumber as i_trackingNumber', // Sesuai dengan interface Anda
      'items.weight as i_weight',
      'items.dimension as i_dimensions',
      'items.finalWarehouseId as i_finalWarehouseId',
      'items.createdAt as i_createdAt',
      'items.updatedAt as i_updatedAt',
    );
  
    // 2. Mengelompokkan (Grouping) data
    const stockMap = new Map<number, StockCompleted>();
  
    for (const row of rawData) {
      const stockId = row.id;
      // const warehouseId = row.w_id as number;
  
      stockMap.set(stockId, {
        id : row.id,
        quantity : row.quantity,
        status : row.status,
        createdAt : row.createdAt,
        updatedAt : row.updatedAt,
        warehouse: {
          id: row.w_id,
          name: row.w_name as string,
          location: [row.latitude as number, row.longitude as number],
          lastUpdated: new Date(row.w_lastUpdated), 
          createdAt: new Date(row.w_createdAt),
          updatedAt: new Date(row.w_updatedAt),
        },
        item: {
          id: row.i_id as number,
          trackingNumber: row.i_trackingNumber as string,
          weight: row.i_weight as number,
          dimension: row.i_dimensions as number,
          createdAt: new Date(row.i_createdAt),
          updatedAt: new Date(row.i_updatedAt),
          finalWarehouseId: row.finalWarehouseId
        }
      })

    }
  
    // 3. Konversi Map ke Array
    return Array.from(stockMap.values());

}
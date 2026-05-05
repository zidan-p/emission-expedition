import { DeliverySchedule } from "database/schema/delivery-schedule";
import { Item } from "database/schema/item";
import { Warehouse } from "database/schema/warehouse";

export interface DeliveryScheduleWithItems extends DeliverySchedule {

  
  // Informasi lokasi
  originWarehouse: Warehouse;
  destinationWarehouse: Warehouse;
  
  // Daftar muatan (Dihasilkan dari LEFT JOIN ke schedule_items dan items)
  items: Item[];
  
  // Opsional: Untuk kemudahan UI/UX di frontend (bisa dikalkulasi di backend)
  currentTotalWeight?: number; 
  currentTotalVolume?: number;
}
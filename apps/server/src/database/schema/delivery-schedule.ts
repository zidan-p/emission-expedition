import { BaseEntity } from "~/shared/base-entitiy";
import { DeliveryScheduleStatus } from "./delivery-schedule-status";




export interface DeliverySchedule extends BaseEntity {
  originWarehouseId: number;      // Berangkat dari mana
  destinationWarehouseId: number; // Menuju ke mana
  
  departureTime: Date;            // Rencana waktu keberangkatan
  estimatedArrivalTime: Date;     // Estimasi waktu tiba (ETA)
  actualArrivalTime?: Date;       // Waktu tiba aktual (opsional, diisi saat status ARRIVED)
  
  status: DeliveryScheduleStatus;
}
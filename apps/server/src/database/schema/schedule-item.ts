import { BaseEntity } from "~/shared/base-entitiy";

export interface ScheduleItem extends BaseEntity {
  scheduleId: number; // Foreign key ke DeliverySchedule
  itemId: number;     // Foreign key ke Item (Paket)
  
}
export interface ScheduleItem {
  scheduleId: number; // Foreign key ke DeliverySchedule
  itemId: number;     // Foreign key ke Item (Paket)
  
  createdAt?: Date; 
}
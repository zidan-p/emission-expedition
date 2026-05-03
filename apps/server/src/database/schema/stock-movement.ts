import { BaseEntity } from "~/shared/base-entitiy";
import { StockMovementStatus } from "./stock-movement-status";

export interface StockMovement extends BaseEntity {
  itemId: number;
  fromWarehouseId: number;
  toWarehouseId: number;
  status: StockMovementStatus;
  
  // Opsional: Untuk mencatat kapan berangkat dan kapan sampai
  departedAt?: Date; 
  arrivedAt?: Date;  
}
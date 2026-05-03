import { BaseEntity } from "~/shared/base-entitiy";





export interface Item extends BaseEntity {
  trackingNumber: string;
  weight: number; // in gram
  dimension: number; // in meter

  finalWarehouseId?: number;
  
}
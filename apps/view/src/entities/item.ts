import { BaseEntity } from "./base-entity";





export interface Item extends BaseEntity {
  name: string;
  trackingNumber: string;
  weight: number; // in gram
  dimension: number; // in meter
}
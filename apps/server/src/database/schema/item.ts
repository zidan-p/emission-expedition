import { BaseEntity } from "~/shared/base-entitiy";





export interface Item extends BaseEntity {
  tracking_number: string;
  weight: number; // in gram
  dimensions: number; // in meter
}
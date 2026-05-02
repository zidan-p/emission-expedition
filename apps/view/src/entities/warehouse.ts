import { BaseEntity } from "./base-entity";











export interface Warehouse extends BaseEntity {
  name: string;
  location: [latitude: number, longitude: number];
  lastUpdated: Date;
}
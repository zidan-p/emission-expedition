import { BaseEntity } from "~/shared/base-entitiy";











export interface Warehouse extends BaseEntity {
  name: string;
  location: [latitude: number, longitude: number];
  lastUpdated: Date;
}
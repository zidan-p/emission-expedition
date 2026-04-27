import { BaseEntity } from "~/shared/base-entitiy";











export interface FloodSensor extends BaseEntity {
  name: string;
  location: [latitude: number, longitude: number];
  radius: number; // in meters
  waterLevel: number; // in meters
  batteryLevel: number; // in percentage
  lastUpdated: Date;
}
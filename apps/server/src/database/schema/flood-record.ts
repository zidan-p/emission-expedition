import { BaseEntity } from "~/shared/base-entitiy";








export interface FloodRecord extends BaseEntity {
  sensorId: string;
  timestamp: Date;
  waterLevel: number; // in meters
  batteryLevel: number; // in percentage
}
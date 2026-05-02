import { BaseEntity } from "./base-entity";








export interface FloodRecord extends BaseEntity {
  sensorId: string;
  timestamp: Date;
  waterLevel: number; // in meters
  batteryLevel: number; // in percentage
}
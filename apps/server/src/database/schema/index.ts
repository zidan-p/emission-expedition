import { FloodRecord } from "./flood-record";
import { FloodSensor } from "./flood-sensor";
import { Warehouse } from "./warehouse";




declare module 'knex/types/tables' {
  interface Tables {
    flood_sensors: FloodSensor;
    flood_records: FloodRecord;
    warehouses: Warehouse;
  }
}
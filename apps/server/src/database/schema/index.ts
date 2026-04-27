import { FloodRecord } from "./flood-record";
import { FloodSensor } from "./flood-sensor";




declare module 'knex/types/tables' {
  interface Tables {
    flood_sensor: FloodSensor;
    flood_record: FloodRecord
  }
}
import { DeliverySchedule } from "./delivery-schedule";
import { FloodRecord } from "./flood-record";
import { FloodSensor } from "./flood-sensor";
import { Item } from "./item";
import { ScheduleItem } from "./schedule-item";
import { Stock } from "./stock";
import { StockMovement } from "./stock-movement";
import { Warehouse } from "./warehouse";




declare module 'knex/types/tables' {
  interface Tables {
    flood_sensors: FloodSensor;
    flood_records: FloodRecord;
    warehouses: Warehouse;
    items: Item;
    stocks: Stock;
    stock_movements: StockMovement;
    delivery_schedules: DeliverySchedule;
    schedule_item: ScheduleItem;
  }
}
import { Item } from "database/schema/item";
import { Warehouse } from "database/schema/warehouse";



export interface WarehouseWithItems extends Warehouse {
  items: Item[];
}
import { Item } from "@/entities/item";
import { Warehouse } from "@/entities/warehouse";




export interface WarehouseWithItems extends Warehouse {
  items: Item[];
}
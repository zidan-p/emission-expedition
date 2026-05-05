import { Item } from "database/schema/item";
import { Stock } from "database/schema/stock";
import { Warehouse } from "database/schema/warehouse";





export interface ItemCompleted extends Item {
  warehouse: Warehouse;
  stock: Stock;
}
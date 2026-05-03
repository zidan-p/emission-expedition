import { Item } from "database/schema/item";
import { Stock } from "database/schema/stock";
import { Warehouse } from "database/schema/warehouse";




export interface StockCompleted extends Omit<Stock, 'warehouseId' | 'itemId'> {
  item: Item;
  warehouse: Warehouse;
}
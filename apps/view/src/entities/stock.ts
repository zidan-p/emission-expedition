import { BaseEntity } from "~/shared/base-entitiy";
import { StockStatus } from "./stock-status";







export interface Stock extends BaseEntity {
  warehouseId: number
  itemId: number;
  quantity: number; //(Jumlah barang, meskipun untuk ekspedisi biasanya 1 resi = 1 qty)
  status: StockStatus
}
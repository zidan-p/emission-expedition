import { Warehouse } from "@/entities/warehouse";
import { requestor } from "./requestor";
import { WarehouseWithItems } from "@/feature/warehouse-with-items";










export async function getAllWarehouses() {
  const result = await requestor.get<Warehouse[]>("/warehouses");
  return result.data;
}

export async function getAllWarehousesWithItem() {
  const result = await requestor.get<WarehouseWithItems[]>("/warehouses/items");
  return result.data;
}



export interface CreateWarehousePayload {
  name: string;
  location: [latitude: number, longitude: number];
}
export async function createWarehouse(payload: CreateWarehousePayload){
  const result = await requestor.post<Warehouse>("/warehouses", payload);
  return result.data

}
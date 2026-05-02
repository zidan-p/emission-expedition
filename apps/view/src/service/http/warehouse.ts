import { Warehouse } from "@/entities/warehouse";
import { requestor } from "./requestor";










export async function getAllWarehouses() {
  const result = await requestor.get<Warehouse[]>("/warehouses");
  return result.data;
}



export interface CreateWarehousePayload {
  name: string;
  location: [latitude: number, longitude: number];
  radius: number; // in meters
}
export async function createWarehouse(payload: CreateWarehousePayload){
  const result = await requestor.post<Warehouse>("/warehouses", payload);
  return result.data

}
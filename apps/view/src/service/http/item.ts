import { requestor } from "./requestor";






export interface requestExpeditionItemRequest {
  weight: number;
  dimension: number;
  originWarehouseId: number;
  destinationWarehouseId: number;
}
export async function requestExpeditionItem(props: requestExpeditionItemRequest){
  const result = await requestor.post("/items/expedition", props);
  return result.data;
}
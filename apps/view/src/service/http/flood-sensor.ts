import { FloodSensor } from "@/entities/flood-sensor";
import { requestor } from "./requestor";










export async function getAllFloodSensors() {
  const result = await requestor.get<FloodSensor[]>("/flood-sensors");
  return result.data;
}



export interface CreateFloodSensorPayload {
  name: string;
  location: [latitude: number, longitude: number];
  radius: number; // in meters
}
export async function createFloodSensor(payload: CreateFloodSensorPayload){
  const result = await requestor.post<FloodSensor>("/flood-sensors", payload);
  return result.data

}
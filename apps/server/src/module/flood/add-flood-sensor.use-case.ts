import { db } from "database";
import { ArgumentNotProvidedAppException, NotFoundAppException } from "error";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";





export interface AddFloodSensorUseCaseDTO {
  name?: string;
  location?: [latitude: number, longitude: number];
  radius?: number; // in meters
  waterLevel?: number; // in meters
  batteryLevel?: number; // in percentage
}





export async function  addFloodSensorUseCase(dto: AddFloodSensorUseCaseDTO): Promise<any> {
  const insertData: any = {};
  if (dto.name !== undefined) insertData.name = dto.name;
  if (dto.location !== undefined) insertData.location = `POINT(${dto.location[1]} ${dto.location[0]})`;
  if (dto.radius !== undefined) insertData.radius = dto.radius;
  if (dto.waterLevel == undefined) insertData.waterLevel = dto.waterLevel;
  if (dto.batteryLevel !== undefined) insertData.batteryLevel = dto.batteryLevel;

  if(!dto.waterLevel) insertData.waterLevel = 1.2;
  if(!dto.batteryLevel) insertData.batteryLevel = 100;


  const [newFloodSensor] = await db("flood_sensors")
    .insert(insertData)
    .returning("*");

  return newFloodSensor;
}

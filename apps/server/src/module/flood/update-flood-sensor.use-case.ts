import { db } from "database";
import { ArgumentNotProvidedAppException, NotFoundAppException } from "error";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";





export interface UpdateFloodSensorUseCaseDTO {
  floodSensorId: number;
  name?: string;
  location?: [latitude: number, longitude: number];
  radius?: number; // in meters
  waterLevel?: number; // in meters
  batteryLevel?: number; // in percentage
}





export async function  updateFloodSensorUseCase(dto: UpdateFloodSensorUseCaseDTO): Promise<any> {
  if(!dto.floodSensorId) throw new ArgumentNotProvidedAppException(
    "please provide floodSensorId", "floodSensorId"
  );


  const floodSensor = await db("flood_sensors").where("id", dto.floodSensorId).first();
  if (!floodSensor) throw new NotFoundAppException(
    "flood sensor not found with id " + dto.floodSensorId
  );

  const updateData: any = {};
  if (dto.name !== undefined) updateData.name = dto.name;
  if (dto.location !== undefined) updateData.location = `POINT(${dto.location[1]} ${dto.location[0]})`;
  if (dto.radius !== undefined) updateData.radius = dto.radius;
  if (dto.waterLevel !== undefined) updateData.waterLevel = dto.waterLevel;
  if (dto.batteryLevel !== undefined) updateData.batteryLevel = dto.batteryLevel;

  const [updatedFloodSensor] = await db("flood_sensors")
    .where("id", dto.floodSensorId)
    .update(updateData)
    .returning("*");

  return updatedFloodSensor;
}

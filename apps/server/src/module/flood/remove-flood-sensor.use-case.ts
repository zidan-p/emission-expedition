import { db } from "database";
import { NotFoundAppException } from "error";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";












export interface RemoveFloodSensorUseCaseDTO {
  floodSensorId: number;
}



export async function  removeFloodSensorUseCase(dto: RemoveFloodSensorUseCaseDTO): Promise<any> {
  const result = await db("flood_sensors").where("id", dto.floodSensorId).first();
  if (!result) throw new NotFoundAppException("flood sensor not found with id " + dto.floodSensorId);

  await db("flood_sensors").where("id", dto.floodSensorId).delete();
}

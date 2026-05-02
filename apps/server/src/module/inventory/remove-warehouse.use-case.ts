import { db } from "database";
import { NotFoundAppException } from "error";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";












export interface RemoveWarehouseUseCaseDTO {
  floodSensorId: number;
}



export async function  removeWarehouseUseCase(dto: RemoveWarehouseUseCaseDTO): Promise<any> {
  const result = await db("warehouses").where("id", dto.floodSensorId).first();
  if (!result) throw new NotFoundAppException("flood sensor not found with id " + dto.floodSensorId);

  await db("warehouses").where("id", dto.floodSensorId).delete();
}

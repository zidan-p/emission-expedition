import { db } from "database";
import { ArgumentNotProvidedAppException, NotFoundAppException } from "error";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";





export interface UpdateWarehouseUseCaseDTO {
  floodSensorId: number;
  name?: string;
  location?: [latitude: number, longitude: number];
}





export async function  updateWarehouseUseCase(dto: UpdateWarehouseUseCaseDTO): Promise<any> {
  if(!dto.floodSensorId) throw new ArgumentNotProvidedAppException(
    "please provide floodSensorId", "floodSensorId"
  );


  const floodSensor = await db("warehouses").where("id", dto.floodSensorId).first();
  if (!floodSensor) throw new NotFoundAppException(
    "flood sensor not found with id " + dto.floodSensorId
  );

  const updateData: any = {};
  if (dto.name !== undefined) updateData.name = dto.name;
  if (dto.location !== undefined) updateData.location = `POINT(${dto.location[1]} ${dto.location[0]})`;

  const [updatedWarehouse] = await db("warehouses")
    .where("id", dto.floodSensorId)
    .update(updateData)
    .returning("*");

  return updatedWarehouse;
}

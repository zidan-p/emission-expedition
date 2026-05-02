import { db } from "database";





export interface AddWarehouseUseCaseDTO {
  name?: string;
  location?: [latitude: number, longitude: number];
}





export async function  addWarehouseUseCase(dto: AddWarehouseUseCaseDTO): Promise<any> {
  const insertData: any = {};
  if (dto.name !== undefined) insertData.name = dto.name;
  if (dto.location !== undefined) insertData.location = `POINT(${dto.location[1]} ${dto.location[0]})`;


  const [newWarehouse] = await db("warehouses")
    .insert(insertData)
    .returning("*");

  return newWarehouse;
}

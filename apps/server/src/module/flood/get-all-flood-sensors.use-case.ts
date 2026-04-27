import { db } from "database";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";










export async function getAllFloodSensorsUseCase(): Promise<any> {
  const sensors = await db("flood_sensor")
    .select("*");

  return sensors;
}
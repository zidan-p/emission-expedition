import { db } from "database";
import { Warehouse } from "database/schema/warehouse";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";







export interface GetWarehousePointsRealtimeByClientRadiusUseCaseDTO {
  clientLocation: {
    latitude: number;
    longitude: number;
  };
  radiusInMeters: number;
}

interface WarehouseWithDistance extends Warehouse {
  distanceMeters: number
  latitude: number;
  longitude: number;
}



export async function getWarehousePointsRealtimeByClientRadiusUseCase (dto: GetWarehousePointsRealtimeByClientRadiusUseCaseDTO): Promise<any> {
  const { longitude, latitude } = dto.clientLocation;
  const { radiusInMeters } = dto;

  //@ts-ignore
  const rawSensors: WarehouseWithDistance[] = await db("warehouses")
    .select(
      "id",
      "name",
      "lastUpdated",
      "location",
      db.raw('ST_X(location::geometry) as longitude'),
      db.raw('ST_Y(location::geometry) as latitude'),
      db.raw(
        `ST_Distance(location, ST_GeogFromText('SRID=4326;POINT(? ?)')) as distanceMeters`, 
        [longitude, latitude]
      )
    )
    .whereRaw(
      `ST_DWithin(location, ST_GeogFromText('SRID=4326;POINT(? ?)'), ?)`, 
      [longitude, latitude, radiusInMeters]
    )
    .orderBy('distanceMeters', 'asc');


  return rawSensors.map(sensor => ({
    id: sensor.id,
    name: sensor.name,
    lastUpdated: sensor.lastUpdated,
    location: sensor.location,
    longitude: sensor.longitude,
    latitude: sensor.latitude,
    distanceMeters: sensor.distanceMeters
  }));
}
import { db } from "database";
import { FloodSensor } from "database/schema/flood-sensor";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";







export interface GetFloodSensorPointRealtimeByClientRadiusUseCaseDTO {
  clientLocation: {
    latitude: number;
    longitude: number;
  };
  radiusInMeters: number;
}

interface FloodSensorWithDistance extends FloodSensor {
  distanceMeters: number
  latitude: number;
  longitude: number;
}



export async function getFloodSensorPointRealtimeByClientRadiusUseCase (dto: GetFloodSensorPointRealtimeByClientRadiusUseCaseDTO): Promise<any> {
  const { longitude, latitude } = dto.clientLocation;
  const { radiusInMeters } = dto;

  //@ts-ignore
  const rawSensors: FloodSensorWithDistance[] = await db("flood_sensors")
    .select(
      "id",
      "name",
      "radius", // in meters
      "waterLevel", // in meters
      "batteryLevel", // in percentage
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
    radius: sensor.radius,
    waterLevel: sensor.waterLevel,
    batteryLevel: sensor.batteryLevel,
    lastUpdated: sensor.lastUpdated,
    location: sensor.location,
    longitude: sensor.longitude,
    latitude: sensor.latitude,
    distanceMeters: sensor.distanceMeters
  }));
}
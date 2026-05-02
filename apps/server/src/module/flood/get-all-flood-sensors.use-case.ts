import { db } from "database";
import { FloodSensor } from "database/schema/flood-sensor";
import { Knex } from "knex";
import { UseCase } from "~/shared/use-case";










export async function getAllFloodSensorsUseCase(): Promise<FloodSensor[]> {
  const rawSensors = await db("flood_sensors")
    // .select("*");
    .select(
      'id',
      'name',
      'radius',
      'waterLevel',
      'batteryLevel',
      'lastUpdated',
      'created_at',
      'updated_at',
      
      // EKSTRAKSI KOORDINAT: Jangan select('location') langsung
      // ST_X mengambil garis bujur (Longitude), ST_Y mengambil garis lintang (Latitude)
      db.raw('ST_X(location::geometry) as longitude'),
      db.raw('ST_Y(location::geometry) as latitude')
    )

  // @ts-ignore
  const mappedSensors: FloodSensor[] = rawSensors.map((row: any) => {
    return {
      id: row.id as number,
      name: row.name as string,
      radius: row.radius as number,
      waterLevel: row.waterLevel as number,
      batteryLevel: row.batteryLevel as number,
      lastUpdated: row.lastUpdated as string,
      createdAt: row.created_at as string,
      updatedAt: row.updated_at as string,
      
      // PEMBENTUKAN TUPLE:
      // Gabungkan latitude dan longitude yang diekstrak menjadi array [lat, lng]
      location: [row.latitude as number, row.longitude as number]
    };
});

return mappedSensors;
}
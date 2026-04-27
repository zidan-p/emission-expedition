import { defaultHistoryFields, deleteOnUpdateTrigger, onUpdateTrigger } from "database/migration-utils";
import type { Knex } from "knex";



const tableName = 'flood_sensors';

export async function up(knex: Knex): Promise<void> {
  await knex.schema
    .createTable(tableName, function (table) {
      table.increments("id")
      table.string("name").notNullable();
      table.float("radius").notNullable();
      table.float("waterLevel").notNullable();
      table.float("batteryLevel").notNullable();
      table.timestamp("lastUpdated").notNullable().defaultTo(knex.fn.now());
      table.specificType('location', 'geometry(Point, 4326)');
      defaultHistoryFields(knex, table);
    })
  await knex.raw(onUpdateTrigger(tableName));
}


export async function down(knex: Knex): Promise<void> {
  await knex.raw(deleteOnUpdateTrigger(tableName));
  return knex.schema.dropTable(tableName);
}

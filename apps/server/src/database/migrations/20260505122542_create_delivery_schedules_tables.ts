import { defaultHistoryFields, deleteOnUpdateTrigger, onUpdateTrigger } from "database/migration-utils";
import type { Knex } from "knex";

const tableName = 'delivery_schedules';


export async function up(knex: Knex): Promise<void> {
  await knex.schema
    .createTable(tableName, function (table) {
      table.increments("id")
      table.integer("originWarehouseId")
        .unsigned()
        .nullable()
        .references("id")
        .inTable('warehouses')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      table.integer("destinationWarehouseId")
        .unsigned()
        .nullable()
        .references("id")
        .inTable('warehouses')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      table.string("status").notNullable();

      table.timestamp("departureTime").nullable();
      table.timestamp("estimatedArrivalTime").nullable();
      table.timestamp("actualArrivalTime").nullable();
      
      defaultHistoryFields(knex, table);
    })
  await knex.raw(onUpdateTrigger(tableName));
}


export async function down(knex: Knex): Promise<void> {
  await knex.raw(deleteOnUpdateTrigger(tableName));
  return knex.schema.dropTable(tableName);
}
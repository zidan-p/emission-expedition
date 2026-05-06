import { defaultHistoryFields, deleteOnUpdateTrigger, onUpdateTrigger } from "database/migration-utils";
import type { Knex } from "knex";



const tableName = 'items';

export async function up(knex: Knex): Promise<void> {
  await knex.schema
    .createTable(tableName, function (table) {
      table.increments("id")
      table.string("trackingNumber").notNullable();
      table.integer("weight").notNullable();
      table.integer("dimension").notNullable();

      table.integer("finalWarehouseId")
        .unsigned()
        .nullable()
        .references("id")
        .inTable('warehouses')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      
      defaultHistoryFields(knex, table);
    })
  await knex.raw(onUpdateTrigger(tableName));
}


export async function down(knex: Knex): Promise<void> {
  await knex.raw(deleteOnUpdateTrigger(tableName));
  return knex.schema.dropTable(tableName);
}

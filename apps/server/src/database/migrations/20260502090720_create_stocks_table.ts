import { defaultHistoryFields, deleteOnUpdateTrigger, onUpdateTrigger } from "database/migration-utils";
import type { Knex } from "knex";



const tableName = 'stocks';


export async function up(knex: Knex): Promise<void> {
  await knex.schema
    .createTable(tableName, function (table) {
      table.increments("id")
      table.integer("warehousesId")
        .unsigned()
        .nullable()
        .references("id")
        .inTable('warehouses')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      table.integer("itemId")
        .unsigned()
        .nullable()
        .references("id")
        .inTable('items')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      table.string("status").notNullable();
      table.integer("quantity").notNullable();
      
      defaultHistoryFields(knex, table);
    })
  await knex.raw(onUpdateTrigger(tableName));
}


export async function down(knex: Knex): Promise<void> {
  await knex.raw(deleteOnUpdateTrigger(tableName));
  return knex.schema.dropTable(tableName);
}
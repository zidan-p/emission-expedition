import { defaultHistoryFields, deleteOnUpdateTrigger, onUpdateTrigger } from "database/migration-utils";
import type { Knex } from "knex";


const tableName = 'schedule_items';


export async function up(knex: Knex): Promise<void> {
  await knex.schema
    .createTable(tableName, function (table) {
      table.increments("id")
      table.integer("scheduleId")
        .unsigned()
        .nullable()
        .references("id")
        .inTable('delivery_schedules')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
      table.integer("itemId")
        .unsigned()
        .nullable()
        .references("id")
        .inTable('items')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
      
      defaultHistoryFields(knex, table);
    })
  await knex.raw(onUpdateTrigger(tableName));
}


export async function down(knex: Knex): Promise<void> {
  await knex.raw(deleteOnUpdateTrigger(tableName));
  return knex.schema.dropTable(tableName);
}
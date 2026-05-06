import { defaultHistoryFields, deleteOnUpdateTrigger, onUpdateTrigger } from "database/migration-utils";
import type { Knex } from "knex";

const tableName = 'stock_movements';



export async function up(knex: Knex): Promise<void> {
  const exists = await knex.schema.hasTable(tableName);

  if(exists) return;

  await knex.schema
    .createTable(tableName, function (table) {
      table.increments("id");
      table.integer("fromWarehouseId")
        .unsigned()
        .nullable()
        .references("id")
        .inTable('warehouses')
        .onDelete('SET NULL')
        .onUpdate('CASCADE');
      table.integer("toWarehouseId")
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
      table.timestamp("departedAt").nullable();
      table.timestamp("arrivedAt").nullable();
      
      defaultHistoryFields(knex, table);
    })
  await knex.raw(onUpdateTrigger(tableName));
}


export async function down(knex: Knex): Promise<void> {
  const exists = await knex.schema.hasTable(tableName);
  
  if (exists) {
    await knex.raw(deleteOnUpdateTrigger(tableName));
    await knex.schema.dropTable(tableName);
  }
  // await knex.raw(deleteOnUpdateTrigger(tableName));
  // return knex.schema.dropTable(tableName);
}
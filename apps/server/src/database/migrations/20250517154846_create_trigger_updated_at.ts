import type { Knex } from "knex";

// see -- https://stackoverflow.com/questions/36728899/knex-js-auto-update-trigger/48028011#48028011
const ON_UPDATE_TIMESTAMP_FUNCTION = `
  CREATE OR REPLACE FUNCTION on_update_timestamp()
  RETURNS trigger AS $$
  BEGIN
    NEW.updated_at = now();
    RETURN NEW;
  END;
$$ language 'plpgsql';
`
const DROP_ON_UPDATE_TIMESTAMP_FUNCTION = `DROP FUNCTION on_update_timestamp`

export async function up(knex: Knex): Promise<void> {
  return knex.raw(ON_UPDATE_TIMESTAMP_FUNCTION)
}


export async function down(knex: Knex): Promise<void> {
  return knex.raw(DROP_ON_UPDATE_TIMESTAMP_FUNCTION)
}




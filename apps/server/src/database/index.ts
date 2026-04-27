import knex, { Knex } from 'knex';
import KnexConfig from "./knexfile";

export const db: Knex = knex(KnexConfig);

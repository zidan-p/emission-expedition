import { join, resolve } from "node:path";
import { fileURLToPath } from "url";
import path from "path";



// load env
import {config} from 'dotenv';

// load env when app is reading all import, so it's value can be used for nestjs as env
if(String(process.env.NODE_ENV).toLowerCase() === "production"){
  config({path: resolve(__dirname, "../env/.env.production")});
  console.log("Using Production environment")
}
else if(String(process.env.NODE_ENV).toLowerCase() === "staging"){
  config({path: resolve(__dirname, "../env/.env.staging")}); 
  console.log("Using staging environment")
}
else if(String(process.env.NODE_ENV).toLowerCase() === "test"){
  config({path: resolve(__dirname, "../env/.env.test")}); 
  console.log("Using test environment")
}

// for development and else
else {
  config({path: resolve(__dirname, "../env/.env.local")});
  // console.log(resolve(__dirname, "../env/.env.local"))
  console.log("Using local environment")
}




export const AppConfig = {
  Port: process.env.PORT || 3000,
  AppUrl: process.env.APP_URL || "http://localhost:5173",


  // postgres
  POSTGRES_HOST: process.env.POSTGRES_HOST || "localhost",
  POSTGRES_PORT: process.env.POSTGRES_PORT ? Number(process.env.POSTGRES_PORT) : 5455,
  POSTGRES_USER: process.env.POSTGRES_USER || "postgres",
  POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD || "postgres",
  POSTGRES_DATABASE: process.env.POSTGRES_DATABASE || "flood_db",

  MAX_KG_OF_LOAD: 1000,
} as const;




export const AppConfig = {
  Port: process.env.PORT || 3000,
  AppUrl: process.env.APP_URL || "http://localhost:5173",


  // postgres
    POSTGRES_HOST: process.env.POSTGRES_HOST || "localhost",
    POSTGRES_PORT: process.env.POSTGRES_PORT ? Number(process.env.POSTGRES_PORT) : 5432,
    POSTGRES_USER: process.env.POSTGRES_USER || "postgres",
    POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD || "password",
    POSTGRES_DATABASE: process.env.POSTGRES_DATABASE || "flood_db",
} as const;
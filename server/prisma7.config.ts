import dotenv from "dotenv";
import { defineConfig } from "prisma/config";

dotenv.config({ path: "./.env", override: true });

console.log("CONFIG FILE LOADED");
console.log("DATABASE URL:", process.env.DATABASE_URL);

export default defineConfig({
  schema: "prisma/schema.prisma",

  migrations: {
    path: "prisma/migrations"
  },

  datasource: {
    url: process.env.DATABASE_URL!
  }
});
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pkg from "pg";

const { Pool } = pkg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
const adapter = new PrismaPg(pool);

class CustomPrismaClient extends PrismaClient {
  constructor() {
    super({
      adapter, 
      log: ["query", "error"], 
    });
  }
}

export const prisma = new CustomPrismaClient();

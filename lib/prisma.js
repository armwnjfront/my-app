import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./generated/prisma/client";

function getDatabaseConfig() {
  const dbUrl = process.env.DB_URL;

  if (!dbUrl) {
    throw new Error("DB_URL is not defined");
  }

  let url;
  try {
    url = new URL(dbUrl);
  } catch {
    throw new Error("DB_URL must be a valid database URL");
  }

  const database = decodeURIComponent(url.pathname.replace(/^\//, ""));

  if (!url.hostname || !database) {
    throw new Error("DB_URL must include a host and a database name");
  }

  return {
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database,
  };
}

const globalForPrisma = globalThis;
const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaMariaDb(getDatabaseConfig()),
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;

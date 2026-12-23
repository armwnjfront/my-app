  import { PrismaMariaDb } from "@prisma/adapter-mariadb";
  import { PrismaClient } from "./generated/prisma/client";

  function getSslConfig(url) {
    const urlOption =
      url.searchParams.get("ssl") ??
      url.searchParams.get("sslaccept") ??
      url.searchParams.get("sslmode") ??
      url.searchParams.get("ssl-mode");
    const raw = (urlOption ?? process.env.DB_SSL ?? "").trim().toLowerCase();
    const enabled = [
      "1",
      "true",
      "yes",
      "require",
      "required",
      "strict",
      "verify-ca",
      "verify-full",
    ].includes(raw);

    if (!enabled) {
      return undefined;
    }

    const ca = process.env.DB_SSL_CA?.replace(/\\n/g, "\n").trim();

    return {
      rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false",
      ...(ca ? { ca } : {}),
    };
  }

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

    const requestedLimit = Number.parseInt(
      process.env.DB_CONNECTION_LIMIT ?? "",
      10,
    );
    const connectionLimit =
      Number.isSafeInteger(requestedLimit) && requestedLimit > 0
        ? requestedLimit
        : 5;
    const ssl = getSslConfig(url);

    return {
      host: url.hostname,
      port: url.port ? Number(url.port) : 3306,
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database,
      // Serverless functions each open their own pool, so keep it small.
      connectionLimit,
      ...(ssl ? { ssl } : {}),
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

import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "shop",
  waitForConnections: true,
  enableKeepAlive: true,
});

export default pool;

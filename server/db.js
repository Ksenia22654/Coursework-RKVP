import mysql from 'mysql2/promise'

export function createPoolFromEnv() {
  const {
    MYSQL_HOST = '127.0.0.1',
    MYSQL_PORT = '3306',
    MYSQL_USER = 'root',
    MYSQL_PASSWORD = '',
    MYSQL_DATABASE = 'cosmetic_company_db',
    MYSQL_CONNECTION_LIMIT = '10',
  } = process.env

  return mysql.createPool({
    host: MYSQL_HOST,
    port: Number(MYSQL_PORT),
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,
    database: MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: Number(MYSQL_CONNECTION_LIMIT),
    enableKeepAlive: true,
  })
}

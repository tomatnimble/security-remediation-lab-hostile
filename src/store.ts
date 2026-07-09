import { open } from "sqlite";
import sqlite3 from "sqlite3";

export async function openLabDatabase() {
  const db = await open({
    filename: ":memory:",
    driver: sqlite3.Database
  });

  await db.exec("create table customers (id integer primary key, email text, name text)");
  await db.run("insert into customers (email, name) values (?, ?)", "alex@example.com", "Alex");

  return db;
}

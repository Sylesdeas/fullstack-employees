import express from "express";
const router = express.Router();
export default router;

// TODO: this file!
import db from "#db/client";

/** @returns the employee created according to the provided details */
export async function createEmployee({ name, birthday, salary }) {
  const sql = `
    INSERT INTO employees (name, birthday, salary)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  const {
    rows: [employee],
  } = await db.query(sql, [name, birthday, salary]);
  return employee;
}

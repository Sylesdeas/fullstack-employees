import db from "#db/client";
import { createEmployee } from "#db/queries/employees";

await db.connect();
await seedEmployees();
await db.end();
console.log("Database seeded.");

async function seedEmployees() {
  const employees = [
    { name: "Avery Johnson", birthday: "1988-03-12", salary: 72000 },
    { name: "Blake Rivera", birthday: "1991-07-24", salary: 68000 },
    { name: "Casey Morgan", birthday: "1985-11-02", salary: 91000 },
    { name: "Drew Patel", birthday: "1994-01-18", salary: 64000 },
    { name: "Emerson Lee", birthday: "1989-09-30", salary: 83000 },
    { name: "Finley Brooks", birthday: "1996-05-15", salary: 59000 },
    { name: "Gray Chen", birthday: "1983-12-08", salary: 97000 },
    { name: "Harper Smith", birthday: "1990-04-21", salary: 76000 },
    { name: "Indigo Garcia", birthday: "1993-08-06", salary: 70500 },
    { name: "Jordan Kim", birthday: "1987-02-27", salary: 88000 },
  ];

  for (const employee of employees) {
    await createEmployee(employee);
  }
}

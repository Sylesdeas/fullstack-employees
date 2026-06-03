import db from "#db/client";
import { faker } from "@faker-js/faker";
import { createEmployee } from "#db/queries/employees";

// connect to the data base
await db.connect();

//wait for seed employees to run
await seedEmployees();

//wait for finish
await db.end();

//message on completion
console.log("🌱 Database seeded.");

/*callin in faker to create the data for me. for ( counter we are making 10 employees while our iterator is less than 10 add one - away create employee function which will run 10 times and this calls in the faker data to fill into the database fields.
 */
async function seedEmployees() {
  for (let i = 0; i < 10; i++) {
    await createEmployee({
      name: faker.person.fullName(),
      birthday: faker.date.birthdate(),
      salary: faker.number.int({ min: 30000, max: 150000 }),
    });
  }
}

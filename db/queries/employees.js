import db from "#db/client";

/** @returns the employee created according to the provided details
 * I had claude explain this to me because I just was not understanding and I think its because I just was looking at it the wrong way. I did so many years of retail that I see $ and I think money haha. the value placeholders are for the values incoming from the async function. SQL wont take in those values straight so we use a placeholder instead $1 value one $ value two and so forth. We are using the values coming in to insert a new record into the table. the return creates the row and the id. the await db querty line is how the array maps to the $1 $2 $3 values. the const row line returns that object. we are destructuring it to get the new employee.
 */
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
// === Part 2 ===

/* get employees - make a variable called SQL that will return all employees and return the rows - await the query from sql and return the employees
 */

/** @returns all employees */
export async function getEmployees() {
  const sql = `
  SELECT * FROM employees
  `;
  const { rows: employees } = await db.query(sql);
  return employees;
}

/* creating the function for getting an employee by id - sql variable created to select the employee from the database and our $1 is just a place holder for the id to locate the id inside the database. wait for the query to happen and return that employee

*/

/**
 * @returns the employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function getEmployee(id) {
  const sql = `
  SELECT * FROM employees WHERE id = $1
  `;
  const {
    rows: [employee],
  } = await db.query(sql, [id]);
  return employee;
}

/* create the update employee function. our sql variable sets the name, birthday, salary, and id to the inputs in the function by matching them up as $1, $2, $3, $4. - await for the query to finish and then return the employee

*/

/**
 * @returns the updated employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function updateEmployee({ id, name, birthday, salary }) {
  const sql = `
  UPDATE employees SET name = $1,
  birthday = $2,
  salary = $3
  WHERE id = $4
  RETURNING *
`;
  const {
    rows: [employee],
  } = await db.query(sql, [name, birthday, salary, id]);
  return employee;
}

/* similary here we are getting the id in to check on deleting the employee.call in the id match $1 to id and check if employee exists before deletion - away the db query and return okay on deletion

*/

/**
 * @returns the deleted employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function deleteEmployee(id) {
  const sql = `
  DELETE FROM employees WHERE id = $1
  `;
  const {
    rows: [employee],
  } = await db.query(sql, [id]);
  return employee;
}

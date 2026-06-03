import express from "express";
import {
  getEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
  createEmployee,
} from "#db/queries/employees";

const router = express.Router();
export default router;

/* get all employees. Req = request and res = response. await call the function get employees - response sends back all employees
 */
router.get("/", async (req, res) => {
  const employees = await getEmployees();
  res.send(employees);
});

/* this is the post request for creating an employee. Check to make sure there is a body. insert our variables as the rquirements for the body. if any of those are missing - return missing fields then we calll and await the create employee function
 */
router.post("/", async (req, res) => {
  if (!req.body) {
    return res.status(400).send("Request must have a body");
  }
  const { name, birthday, salary } = req.body;
  if (!name || !birthday || !salary) {
    return res.status(400).send("Missing required fields");
  }
  const employee = await createEmployee({ name, birthday, salary });
  res.status(201).send(employee);
});

/* the request here is getting the employee by id - destructure to req parameter - away the get employee function - auto check against database if employee is found and respond with the employee iof found and if not return an error

*/
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const employee = await getEmployee(id);
  if (!employee) {
    return res.status(404).send("Employee not found");
  }
  res.send(employee);
});

/* put function checks that the request has a body and it checks for the fields for name, birthday, salary - if one of those fields is missing then. it will throw an error. destructure for id - then await the update employee call and that will handle updating those fields. If the employee is not found on the update call - an error will return

*/
router.put("/:id", async (req, res) => {
  if (!req.body) {
    return res.status(400).send("Request must have a body");
  }
  const { name, birthday, salary } = req.body;
  if (!name || !birthday || !salary) {
    return res.status(400).send("Missing required fields");
  }
  const { id } = req.params;
  const employee = await updateEmployee({ id, name, birthday, salary });
  if (!employee) {
    return res.status(404).send("Employee not found");
  }
  res.send(employee);
});

/* same concept as get employee by id but we are deleting oneand we are returning status 204 as a confirmation the employee was deleted and the content is no longer found
 */
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const employee = await deleteEmployee(id);
  if (!employee) {
    return res.status(404).send("Employee not found");
  }
  res.sendStatus(204);
});

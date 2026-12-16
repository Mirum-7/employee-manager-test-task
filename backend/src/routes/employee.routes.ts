import { Router } from "express";
import { createEmployee, getEmployees } from "@/controllers/employee.controller";
import { requireAuth } from "@/middlewares/auth.middleware";

export const employeeRouter = Router();

employeeRouter.use(requireAuth);
employeeRouter.get("/", getEmployees);
employeeRouter.post("/", createEmployee);

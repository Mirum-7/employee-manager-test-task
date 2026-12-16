import type { Request, Response } from "express";
import * as employeeModel from "@/models/employee.model";
import { createEmployeeSchema, employeeFiltersSchema } from "@/schemas/employee.schema";
import * as employeeService from "@/services/employee.service";

export async function getEmployees(request: Request, response: Response) {
  const result = employeeFiltersSchema.safeParse(request.query);

  if (!result.success) {
    return response.status(400).json({ message: result.error.issues[0].message });
  }

  const employees = await employeeService.getEmployees(result.data);
  return response.json({ employees });
}

export async function createEmployee(request: Request, response: Response) {
  const result = createEmployeeSchema.safeParse(request.body);

  if (!result.success) {
    return response.status(400).json({ message: result.error.issues[0].message });
  }

  const employee = await employeeModel.createEmployee(result.data);
  return response.status(201).json({ employee });
}

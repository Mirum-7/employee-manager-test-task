import type { Request, Response } from "express";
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

  const employee = await employeeService.createEmployee(result.data);

  if (!employee) {
    return response.status(404).json({ message: "Отдел не найден" });
  }

  return response.status(201).json({ employee });
}

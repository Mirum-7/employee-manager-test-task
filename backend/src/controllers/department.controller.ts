import type { Request, Response } from "express";
import { findDepartments } from "@/models/department.model";

export async function getDepartments(_request: Request, response: Response) {
  const departments = await findDepartments();
  return response.json({ departments });
}

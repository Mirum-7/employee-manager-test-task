import { Router } from "express";
import { getDepartments } from "@/controllers/department.controller";
import { requireAuth } from "@/middlewares/auth.middleware";

export const departmentRouter = Router();

departmentRouter.use(requireAuth);
departmentRouter.get("/", getDepartments);

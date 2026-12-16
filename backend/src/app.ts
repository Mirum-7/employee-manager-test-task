import express from "express";
import { handleError, handleNotFound } from "@/middlewares/error.middleware";
import { authRouter } from "@/routes/auth.routes";
import { departmentRouter } from "@/routes/department.routes";
import { employeeRouter } from "@/routes/employee.routes";

export const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/departments", departmentRouter);
app.use("/api/employees", employeeRouter);

app.use(handleNotFound);
app.use(handleError);

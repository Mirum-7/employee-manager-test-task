import express from "express";
import { prisma } from "./database/prisma.js";

const app = express();

app.get("/", (_request, response) => {
  response.send("Hello World");
});

await prisma.$connect();
app.listen(3000);

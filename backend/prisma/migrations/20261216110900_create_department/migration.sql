BEGIN TRANSACTION;

CREATE TABLE "Department" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL
);

CREATE UNIQUE INDEX "Department_name_key" ON "Department"("name");

INSERT INTO "Department" ("name")
SELECT DISTINCT "department" FROM "Employee";

CREATE TABLE "new_Employee" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "lastName" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "patronymic" TEXT,
    "position" TEXT NOT NULL,
    "departmentId" INTEGER NOT NULL,
    CONSTRAINT "Employee_departmentId_fkey" FOREIGN KEY ("departmentId")
        REFERENCES "Department" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

INSERT INTO "new_Employee" ("id", "lastName", "firstName", "patronymic", "position", "departmentId")
SELECT e."id", e."lastName", e."firstName", e."patronymic", e."position", d."id"
FROM "Employee" e
JOIN "Department" d ON d."name" = e."department";

DROP TABLE "Employee";
ALTER TABLE "new_Employee" RENAME TO "Employee";
CREATE INDEX "Employee_departmentId_idx" ON "Employee"("departmentId");

COMMIT;

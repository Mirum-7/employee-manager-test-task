import { prisma } from "@/database/prisma";

const demoDepartments = ["Разработка", "Продажи", "Бухгалтерия", "Маркетинг", "Отдел кадров"];

const demoEmployees = [
  {
    lastName: "Соколова",
    firstName: "Анна",
    patronymic: "Олеговна",
    position: "Разработчик",
    department: "Разработка",
  },
  {
    lastName: "Лебедев",
    firstName: "Михаил",
    patronymic: "Андреевич",
    position: "Менеджер по продажам",
    department: "Продажи",
  },
  {
    lastName: "Морозова",
    firstName: "Елена",
    patronymic: "Игоревна",
    position: "Бухгалтер",
    department: "Бухгалтерия",
  },
  {
    lastName: "Волков",
    firstName: "Павел",
    patronymic: "Сергеевич",
    position: "Дизайнер",
    department: "Маркетинг",
  },
  {
    lastName: "Орлова",
    firstName: "Дарья",
    patronymic: "Викторовна",
    position: "Специалист по подбору персонала",
    department: "Отдел кадров",
  },
];

try {
  await prisma.$transaction(async (transaction) => {
    const departmentIds = new Map<string, number>();

    for (const name of demoDepartments) {
      const department = await transaction.department.upsert({
        where: { name },
        create: { name },
        update: {},
      });
      departmentIds.set(name, department.id);
    }

    const employee = await transaction.employee.findFirst({ select: { id: true } });

    if (!employee) {
      const data = demoEmployees.map(({ department, ...fields }) => {
        const departmentId = departmentIds.get(department);

        if (departmentId === undefined) {
          throw new Error(`Отдел не найден: ${department}`);
        }

        return { ...fields, departmentId };
      });

      await transaction.employee.createMany({ data });
    }
  });
} finally {
  await prisma.$disconnect();
}

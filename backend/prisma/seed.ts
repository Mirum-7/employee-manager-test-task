import { prisma } from "@/database/prisma";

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
    const employee = await transaction.employee.findFirst({ select: { id: true } });

    if (!employee) {
      await transaction.employee.createMany({ data: demoEmployees });
    }
  });
} finally {
  await prisma.$disconnect();
}

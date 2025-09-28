import { Prisma, Quizz } from "@prisma/client";

export interface QuizzRepository {
  create(data: Prisma.QuizzCreateInput): Promise<Quizz>;
}
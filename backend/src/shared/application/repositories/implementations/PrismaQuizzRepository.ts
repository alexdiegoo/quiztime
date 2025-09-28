import { injectable } from "tsyringe";

import { Prisma, Quizz } from "@prisma/client";
import prisma from "../../../infra/database/orm";
import { QuizzRepository } from "../QuizzRepository";

@injectable()
export class PrismaQuizzRepository implements QuizzRepository {
  async create(data: Prisma.QuizzCreateInput): Promise<Quizz> {
    return await prisma.quizz.create({
      data,
    });
  }
}
import { Request, Response } from "express";
import { container } from "tsyringe";

import * as z from "zod" ;

import { CreateQuizzUseCase } from "./CreateQuizzUseCase";

const Quizz = z.object({
    title: z.string().min(6).max(255),
    description: z.string().min(6).max(1024),
    questions: z.array(z.object({
        question: z.string().min(6).max(1024),
        options: z.array(z.object({
            value: z.string().min(1).max(255),
            isCorrect: z.boolean().optional()
        })).min(4)
    })).min(1)
});

export class CreateQuizzController {
  async handle(req: Request, res: Response) {
    try {
        const createQuizzUseCase = container.resolve(CreateQuizzUseCase);

        const quizzData = Quizz.parse(req.body);

        const result = await createQuizzUseCase.execute(quizzData);

        return res.status(201).json(result);
    } catch(error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.issues });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
  }
}
import { injectable, inject } from "tsyringe";

import { QuizzRepository } from "../../shared/application/repositories/QuizzRepository";
import { Dependencies } from "../../shared/application/dependencies";

interface DTO {
    title: string;
    description: string;
    questions: {
        question: string;
        options: {
            value: string;
            isCorrect?: boolean;
        }[];
    }[];
}

@injectable()
export class CreateQuizzUseCase {
    constructor(
        @inject(Dependencies.QuizzRepository)
        private quizzRepository: QuizzRepository
    ){}
    async execute(dto: DTO) {
        const quizz = await this.quizzRepository.create({
            title: dto.title,
            description: dto.description,
            questions: dto.questions
        });

        return quizz;
    }
}
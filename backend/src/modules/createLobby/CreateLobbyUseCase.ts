import { inject, injectable } from "tsyringe"
import { nanoid } from "nanoid";

import { LobbyRepository } from "../../shared/application/repositories/LobbyRepository";
import { Dependencies } from "../../shared/application/dependencies";

interface DTO {
    quizzId: string;
}

@injectable()
export class CreateLobbyUseCase {
    constructor(
        @inject(Dependencies.LobbyRepository)
        private readonly lobbyRepository: LobbyRepository
    ){}
    async execute(dto: DTO) {
        const lobby = await this.lobbyRepository.create({
            id: nanoid(6),
            quizz: {
                connect: {
                    id: dto.quizzId
                }
            }
        })

        return lobby;
    }
}
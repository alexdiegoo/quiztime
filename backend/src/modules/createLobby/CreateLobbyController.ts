import { Request, Response } from "express";
import { container } from "tsyringe";
import * as z from "zod";

import { CreateLobbyUseCase } from "./CreateLobbyUseCase";

const Lobby = z.object({
    quizzId: z.string().nonempty()
});

export class CreateLobbyController {
    async handle(req: Request, res: Response) {
        try {
            const lobbyData = Lobby.parse(req.body);

            const createLobbyUseCase = container.resolve(CreateLobbyUseCase);

            const result = await createLobbyUseCase.execute({
                quizzId: lobbyData.quizzId
            });

            return res.status(201).json(result);
        } catch(error) {
            if (error instanceof z.ZodError) {
                    return res.status(400).json({ errors: error.issues });
            }
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}
import { injectable } from "tsyringe";

import { Prisma, Lobby } from "@prisma/client";
import prisma from "../../../infra/database/orm";
import { LobbyRepository } from "../LobbyRepository";

@injectable()
export class PrismaLobbyRepository implements LobbyRepository {
  async create(data: Prisma.LobbyCreateInput): Promise<Lobby> {
    return await prisma.lobby.create({
      data,
    });
  }
}
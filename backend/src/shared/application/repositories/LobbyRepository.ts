import { Prisma, Lobby } from "@prisma/client";

export interface LobbyRepository {
  create(data: Prisma.LobbyCreateInput): Promise<Lobby>;
}
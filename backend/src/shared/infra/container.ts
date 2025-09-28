import { container } from "tsyringe";

import { Dependencies } from "../application/dependencies";

import { QuizzRepository } from "../application/repositories/QuizzRepository";
import { PrismaQuizzRepository } from "../application/repositories/implementations/PrismaQuizzRepository";
import { LobbyRepository } from "../application/repositories/LobbyRepository";
import { PrismaLobbyRepository } from "../application/repositories/implementations/PrismaLobbyRepository";

container.registerSingleton<QuizzRepository>(
  Dependencies.QuizzRepository,
  PrismaQuizzRepository
);

container.registerSingleton<LobbyRepository>(
  Dependencies.LobbyRepository,
  PrismaLobbyRepository
);
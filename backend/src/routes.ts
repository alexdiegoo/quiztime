import { Router } from "express";

import { CreateQuizzController } from "./modules/createQuizz/CreateQuizzController";
import { CreateLobbyController } from "./modules/createLobby/CreateLobbyController";

const router = Router();

const createQuizzController = new CreateQuizzController();
const createLobbyController = new CreateLobbyController();


router.post("/quizz", createQuizzController.handle);
router.post("/lobby", createLobbyController.handle);

export default router;
    
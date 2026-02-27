import express from "express";
import AuthController from "../controllers/AuthController.js";

export const authRouter = express.Router();


authRouter.post("/messages/post", AuthController.sendMessage)

authRouter.post("/verification", AuthController.createSession)

 authRouter.get("/auth/status", AuthController.checkAuth)
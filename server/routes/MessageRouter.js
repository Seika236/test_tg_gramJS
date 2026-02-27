import express from "express";
import MessageController from "../controllers/MessageController.js";

export const messageRouter = express.Router();


messageRouter.post("/messages/send", MessageController.sendMessage)
import dotenv from "dotenv";
dotenv.config();

import express from 'express';
import {authRouter} from "./routes/AuthRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import {messageRouter} from "./routes/MessageRouter.js";

const app = express()

const PORT = 8000

app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:5173",
  optionsSuccessStatus: 200,
  credentials: true,
}))
app.use(express.json())
app.use(authRouter);
app.use(messageRouter)

const start =  async () => {
  try {
    await app.listen(PORT || 8000, () => {
      console.log("Server running on port 8000");
    });
  } catch (e) {
    console.log(e);
  }
}

start()




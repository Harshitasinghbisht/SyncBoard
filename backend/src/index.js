
import dotenv from 'dotenv';
import express from "express";
import db from './utils/db.js';
import cors from "cors";
import cookieParser from 'cookie-parser';
import http from "http";
import { initSocket } from './utils/socket.js';

import router from "./routes/user.routes.js";
import boardRouter from './routes/board.routes.js';
import listRouter from './routes/list.routes.js';
import cardRouter from './routes/card.routes.js';
import historyRouter from './routes/history.routes.js';

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://sync-board-v1.vercel.app"
    ],
    credentials: true,
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS', 'PUT', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const port = process.env.PORT || 3000;

app.use("/api/v1/user", router);
app.use("/api/v1/boards", boardRouter);
app.use("/api/v1/lists", listRouter);
app.use("/api/v1/cards", cardRouter);
app.use("/api/v1/history", historyRouter);

const startServer = async () => {
    try {
        await db();

        console.log("MongoDB connection established");

        initSocket(server);

        server.listen(port, () => {
            console.log(`App listening on port ${port}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

// Webpage link: https://blog-website.trashemail3301.workers.dev
import "dotenv/config";
import express from "express";
import passport from "passport";
import cors from "cors";
import path, { dirname } from "node:path"
import { fileURLToPath } from "node:url"
import routes from "./routes/index.js";
import repos from "./repositories/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env["EXPRESS_PORT"];

const allowedOrigins = ["https://blog-website.trashemail3301.workers.dev", "http://localhost:8080"];

app.use(cors({
    origin: function (origin, cb) {
        if (!origin || allowedOrigins.includes(origin)) {
            cb(null, true)
        } else {
            cb(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    optionsSuccessStatus: 200
}));

app.use(passport.initialize());

import "./config/passport.js";

app.use((req, res, next) => {
    req.context = {
        repos
    }
    next();
});

app.use(express.json());

app.use("/api/user", routes.user);
app.use("/api/post", routes.post);
app.use("/api/comment", routes.comment);
app.use("/api", routes.auth);

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).send(err.messsage);
});

app.listen(PORT, () => { console.log(`Port ${PORT} is running.`) });
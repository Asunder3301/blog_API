import "dotenv/config";
import express from "express";
import path, { dirname } from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env["EXPRESS_PORT"];

app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).send(err.messsage);
});

app.listen(PORT, () => { console.log(`Port ${PORT} is running.`) });
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, "db.json");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.send("MIRA API is running!");
});

app.get("/:resource", (req, res) => {
    const database = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
    const resource = req.params.resource;

    if (!database[resource]) {
        return res.status(404).json({ message: "Resource not found" });
    }

    res.json(database[resource]);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`MIRA API running on port ${PORT}`);
});
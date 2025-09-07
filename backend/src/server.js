import express from "express"; // module
import dotenv from "dotenv";
import cors from "cors";
import rateLimiter from "./middleware/rateLimiter.js";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import path from "path";

dotenv.config();

// const express = require("express"); // commonjs
const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());
app.use(rateLimiter)
    // middleware
    // app.use((req, res, next) => {
    //     console.log("we just a got new request at ");
    //     next();
    // })
app.use("/api/notes", notesRoutes);
app.use(express.static(path.join(__dirname, '../frontend/dist')));
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server is running on PORT:", PORT);
    });
});
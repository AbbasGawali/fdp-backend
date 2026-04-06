import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import "./config/db.js"; 

import rateLimit from "express-rate-limit";
import recordRoutes from "./routes/record.routes.js";
import userRoutes from "./routes/user.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
}));

app.use("/api/records", recordRoutes);
app.use("/api/users", userRoutes);
app.use("/api/dashboard", dashboardRoutes);


app.get("/", (req, res) => {
    res.send("welcome to backend !");
});



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
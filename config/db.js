import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

try {
    await mongoose.connect(process.env.MONGOURI, { dbName: "fdpassignment" });
    console.log("Db Connection Success");
} catch (error) {
    console.error("DB Connection Failed:", error.message);
    process.exit(1); // Exit the process if DB connection fails
}

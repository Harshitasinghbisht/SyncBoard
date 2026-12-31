
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const db = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected successfully");
    } catch (err) {
        console.error("Database connection failed:", err.message);
        throw err;
    }
};

export default db;

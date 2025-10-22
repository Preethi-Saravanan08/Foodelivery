import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/auth.js";


dotenv.config();

const app = express();

// ✅ Configure CORS once here
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true,
  })
);

app.use(express.json());
app.use("/api/auth", authRouter);

const PORT = process.env.PORT || 5175;

async function start() {
  try {
    const mongoUri =
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/foodelivery";

    console.log("Using MongoDB URI:", mongoUri);

    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("Connected to MongoDB");

    mongoose.connection.on("error", (err) =>
      console.error("Mongo connection error:", err)
    );
    mongoose.connection.on("disconnected", () =>
      console.warn("Mongo disconnected")
    );

    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
}

start();

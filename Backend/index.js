// import { configDotenv } from "dotenv";
// configDotenv({ path: "./.env" });

import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import categoryRouter from "./routes/categoryRoutes.js";
import productRouter from "./routes/productRoutes.js";
import cors from "cors";
const app = express();

const allowedOrigins = [process.env.FRONTEND_URL];
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(
    () => console.log("DataBase is Connected!"),
    app.listen(4000, () => {
      console.log(`Server is listening on port : ${process.env.PORT || 4000}`);
    })
  )
  .catch((error) => {
    console.log(error);
  });

app.use("/api/v1/auth", userRouter);
app.use("/api/v1/category", categoryRouter);
app.use("/api/v1/product", productRouter);

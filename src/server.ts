import express from "express";
import authRouter from "./routes/authRoute";
import analyticsRouter from "./routes/analyticsRoute";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(express.json());
app.use(errorHandler);

app.use("/api/auth", authRouter);
app.use("/api/analytics", analyticsRouter);

app.listen(3000, () => {
  console.log("server running in port 3000");
});

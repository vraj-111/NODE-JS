import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/shared/config/db.js";
import httpError from "./src/shared/middleware/HttpError.js";
import superAdminRouter from "./src/features/super admin/superAdmin.route.js";


dotenv.config({ path: "./.env" });

const app = express();


app.use(express.json());

app.get("/", (req, res) => {
  res.json("hello from Baccha's Event x server");
});
app.use((req, res, next) => {
  return next(new httpError("requested route not found", 404));
});
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }
  res
    .status(error.statusCode || error.status || 500)
    .json({ message: error.message || "internal server error" });
});
const port = process.env.PORT || 5001;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      return next(new httpError("failed to connect db", 500));
    }
    app.listen(port, (err) => {
      if (err) {
        return console.log(err.message);
      }
      console.log(`server is running on port ${port}`);
    });
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
}
startServer();
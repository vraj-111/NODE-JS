import express from "express";
import userController from "./user.controller.js";
import registerSchema from "./zod.js";
import validate from "../../../middleware/validation.js";

const Routes = express.Router();
Routes.post("/register", validate(registerSchema), userController.UserRegister);
Routes.get("/getUser/:id", userController.getUserById);
Routes.put("/updateUser/:id", userController.updateUser);
Routes.delete("/deleteUser/:id", userController.deleteUser);

export default Routes;

import express from "express";
import userController from "./user.controller.js"


const Routes = express.Router();

Routes.post("/add",userController.UserRegister);

export default Routes;
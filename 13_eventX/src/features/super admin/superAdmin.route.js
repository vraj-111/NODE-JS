import express from "express";
import { getProfile, login, logout } from "./superAdmin.controller.js";
import superAdminAuth from "./superAdmin.auth.js";

const router = express.Router();

router.post("/login", login);
router.post("/logout", superAdminAuth, logout);
router.get("/me", superAdminAuth, getProfile);

export default router;
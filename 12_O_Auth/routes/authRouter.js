import express from "express";
import passport from "../config/passport.js";

const router = express.Router();

router.get("/login", (req, res) => {
  res.render("login");
});

router.get(
  "/google/login",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/auth/login" }),
  (req, res) => {
    res.redirect("/");
  },
);

export default router;

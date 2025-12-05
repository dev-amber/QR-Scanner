import express from "express";
import {  googleLogin, login, signup } from "../controllers/authcontroller.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/google-login", googleLogin);

export default router;

import express from "express";
import { register, login, logout } from "./auth.controller.js";

import { registerValidation, loginValidation } from "./auth.validation.js";
import { validate } from "../../middleware/validate.js";
import { protect } from "../../middleware/auth.js"; 

const router = express.Router();

router.post("/register", registerValidation, validate, register);
router.post("/login", loginValidation, validate, login);
router.post("/logout", logout);
router.post("/me", protect, (req, res) => {
    res.json(req.user);
});

export default router;
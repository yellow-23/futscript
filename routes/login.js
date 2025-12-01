import express from "express";
import { generarToken } from "../utils/jwt.js";

const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    const token = generarToken({ username });
    return res.json({ token });
  }

  return res.status(400).json({ error: "Credenciales incorrectas" });
});

export default router;

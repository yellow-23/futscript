import { validarToken } from "../utils/jwt.js";

export const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ error: "Token faltante" });

  try {
    validarToken(token);
    next();
  } catch (e) {
    return res.status(401).json({ error: "Token inválido" });
  }
};

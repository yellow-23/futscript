import jwt from "jsonwebtoken";

export const secretKey = "loki-key-secret";

export const generarToken = (payload) => {
  return jwt.sign(payload, secretKey, { expiresIn: "1h" });
};

export const validarToken = (token) => {
  return jwt.verify(token, secretKey);
};

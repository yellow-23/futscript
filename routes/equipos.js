import express from "express";
import { pool } from "../db/connection.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

// GET equipos
router.get("/equipos", async (req, res) => {
  const { rows } = await pool.query(
    "SELECT id, name FROM equipos ORDER BY id"
  );
  res.status(200).json(rows);
});

// POST equipo (protegido)
router.post("/equipos", authMiddleware, async (req, res) => {
  const { name } = req.body;

  const query = "INSERT INTO equipos (name) VALUES ($1)";
  await pool.query(query, [name]);

  res.status(201).json({ message: "Equipo creado" });
});

// GET jugadores x equipo
router.get("/equipos/:teamID/jugadores", async (req, res) => {
  const { teamID } = req.params;

  const query = `
    SELECT jugadores.name, jugadores.posicion 
    FROM jugadores
    INNER JOIN equipos ON jugadores.team_id = equipos.id
    WHERE equipos.id = $1
  `;

  const { rows } = await pool.query(query, [teamID]);
  res.status(200).json(rows);
});

// POST jugador (protegido)
router.post("/equipos/:teamID/jugadores", authMiddleware, async (req, res) => {
  const { teamID } = req.params;
  const { name, posicion } = req.body;

  await pool.query(
    "INSERT INTO jugadores (name, posicion, team_id) VALUES ($1, $2, $3)",
    [name, posicion, teamID]
  );

  res.status(201).json({ message: "Jugador creado" });
});

export default router;

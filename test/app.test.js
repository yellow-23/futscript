import request from "supertest";
import app from "../server.js";

describe("Tests FutScript", () => {

  test("GET /equipos retorna array y 200", async () => {
    const res = await request(app).get("/equipos");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST /login credenciales correctas → object", async () => {
    const res = await request(app)
      .post("/login")
      .send({ username: "admin", password: "1234" });

    expect(typeof res.body).toBe("object");
  });

  test("POST /login credenciales incorrectas → 400", async () => {
    const res = await request(app)
      .post("/login")
      .send({ username: "x", password: "y" });

    expect(res.statusCode).toBe(400);
  });

  test("POST /equipos/:id/jugadores con token válido → 201", async () => {
    const login = await request(app)
      .post("/login")
      .send({ username: "admin", password: "1234" });

    const token = login.body.token;

    const res = await request(app)
      .post("/equipos/1/jugadores")
      .set("authorization", token)
      .send({
        name: "Nuevo Jugador",
        posicion: "delantero"
      });

    expect(res.statusCode).toBe(201);
  });

});

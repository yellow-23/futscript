import express from "express";
import loginRouter from "./routes/login.js";
import equiposRouter from "./routes/equipos.js";

const app = express();
app.use(express.json());

app.use("/", loginRouter);
app.use("/", equiposRouter);

app.listen(3000, () => console.log("Servidor corriendo en puerto 3000"));

export default app;

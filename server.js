require("dotenv").config();
const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Conectado a MongoDB Atlas"))
  .catch(err => console.log(err));

const mensajeSchema = new mongoose.Schema({
  usuario: String,
  contenido: String,
  fecha: { type: Date, default: Date.now }
});

const Mensaje = mongoose.model("Mensaje", mensajeSchema);

// Obtener mensajes iniciales
app.get("/mensajes", async (req, res) => {
  const mensajes = await Mensaje.find().sort({ fecha: 1 });
  res.json(mensajes);
});

io.on("connection", (socket) => {
  console.log("Usuario conectado");

  socket.on("nuevoMensaje", async (data) => {
    const mensaje = await Mensaje.create(data);
    io.emit("mensajeActualizado", mensaje);
  });

  socket.on("disconnect", () => {
    console.log("Usuario desconectado");
  });
});

server.listen(process.env.PORT, () => {
  console.log(`Servidor en puerto ${process.env.PORT}`);
});
// index.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Conexión a MongoDB
const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/proyecto-final";
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Conectado a MongoDB"))
.catch(err => console.error("❌ Error al conectar a MongoDB:", err));

// Esquema de ejemplo
const usuarioSchema = new mongoose.Schema({
  nombre: String,
  correo: String,
  password: String,
});
const Usuario = mongoose.model("Usuario", usuarioSchema);

// Rutas
app.get("/", (req, res) => {
  res.send("Servidor backend funcionando correctamente 🚀");
});

app.get("/api/usuarios", async (req, res) => {
  const usuarios = await Usuario.find();
  res.json(usuarios);
});

app.post("/api/usuarios", async (req, res) => {
  const nuevoUsuario = new Usuario(req.body);
  await nuevoUsuario.save();
  res.json({ mensaje: "Usuario registrado correctamente ✅" });
});

// Puerto
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🔥 Servidor backend corriendo en http://localhost:${PORT}`));

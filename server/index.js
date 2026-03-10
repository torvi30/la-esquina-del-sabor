const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.get("/", (req, res) => {
  res.json({ message: "API La Esquina del Sabor funcionando" });
});

app.get("/products", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM products ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    console.error("Error obteniendo productos:", error);
    res.status(500).json({ error: "Error obteniendo productos" });
  }
});

app.get("/combos", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM combos ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    console.error("Error obteniendo combos:", error);
    res.status(500).json({ error: "Error obteniendo combos" });
  }
});

app.get("/business-info", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM business_info LIMIT 1");
    res.json(rows[0] || null);
  } catch (error) {
    console.error("Error obteniendo business info:", error);
    res.status(500).json({ error: "Error obteniendo información del negocio" });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
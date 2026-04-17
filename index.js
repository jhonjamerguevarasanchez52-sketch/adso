// importamos librerías
import express from 'express';
import dotenv from 'dotenv';
import { conectarDB, supabase } from "./db/db.js"; // 👈 corregida la ruta

dotenv.config();

// creamos la app
const app = express();

// conectar DB
conectarDB();

// para leer JSON
app.use(express.json());

// ruta principal
app.get('/', (req, res) => {
    res.send({
        mensaje: "Bienvenido a mi API de Node.js con Express"
    });
});

// ruta saludo
app.get("/saludo", (req, res) => {
    res.send({
        mensaje: "Hola, esta es una ruta de saludo",
        hora: new Date().toLocaleTimeString()
    });
});

// ruta sobre mí (corregida)
app.get("/sobremi", (req, res) => {
    res.send({
        mensaje: "Hola, mi nombre es Jhon Jamer y esta es una ruta sobre mí",
        hora: new Date().toLocaleTimeString()
    });
});


app.get("/usuario", async (req, res) => {
    const { data, error } = await supabase
        .from("usuario")
        .select("*");

    if (error) {
        console.error("Error:", error);
        return res.status(500).json({ error: "Error" });

    }

    console.log("Usuarios obtenidos:", data);

    res.json({
        total: data.length,
        usuarios: data
    });
});

// puerto
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
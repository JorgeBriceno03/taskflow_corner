const express = require("express");
const cors = require("cors");
const taskRoutes = require("./routes/routes");
const { PORT } = require("./config/env");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        mensaje: "API TaskFlow funcionando"
    });
});

app.use("/api/", taskRoutes);

app.use((err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    if (err.message === "NOT_FOUND") {
        return res.status(404).json({
            mensaje: "Tarea no encontrada"
        });
    }

    console.error(err);

    return res.status(500).json({
        mensaje: "Error interno del servidor"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});

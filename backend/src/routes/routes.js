const express = require("express");
const taskController = require("../controllers/controller");

const router = express.Router();

router.get("/", taskController.obtenerTodas);
router.post("/", taskController.crearTarea);
router.patch("/:id", taskController.completarTarea);
router.delete("/:id", taskController.eliminarTarea);

module.exports = router;
const taskService = require("../services/service");

const obtenerTodas = async (req, res, next) => {

    try {
        const tareas = await taskService.obtenerTodas();
        return res.status(200).json(tareas);
    } catch (error) {
        next(error);
    }
};

const crearTarea = async (req, res, next) => {

    try {
    const tarea = req.body;


    //validaciones
    if (!tarea || typeof tarea.nombre !== "string" ||
        tarea.nombre.trim() === "") {

        return res.status(400).json({
            mensaje: "El nombre de la tarea es obligatorio"
        });
    }

    if (!["Alta", "Media", "Baja"].includes(tarea.prioridad)) {

        return res.status(400).json({
            mensaje: "La prioridad no es válida"
        });
    }

    const nuevaTarea = await taskService.crearTarea(tarea);

    return res.status(201).json(nuevaTarea);
    } catch (error) {
        next(error);
    }
};

const completarTarea = async (req, res, next) => {

    try {

        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensaje: "El ID no es válido"
            });
        }

        const tarea = await taskService.completarTarea(id);

        return res.status(200).json(tarea);

    } catch (error) {
        next(error);
    }
};

const eliminarTarea = async (req, res, next) => {

    try {

        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensaje: "El ID no es válido"
            });
        }

        await taskService.eliminarTarea(id);

        return res.status(204).send();

    } catch (error) {
        next(error);
    }
};

module.exports = {
    obtenerTodas,
    crearTarea,
    completarTarea,
    eliminarTarea
};
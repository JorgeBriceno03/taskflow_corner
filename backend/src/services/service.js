let tareas = [];
let siguienteId = 1;

const obtenerTodas = async () => {
    return tareas;
};

const crearTarea = async (data) => {

    //misma estructura de la logica de main.js
    const nuevaTarea = {
        id: siguienteId++,
        nombre: data.nombre.trim(),
        prioridad: data.prioridad,
        completada: false
    };

    tareas.push(nuevaTarea);

    return nuevaTarea;
};

const completarTarea = async (id) => {


    //recorrer la lisra de tareas hasta encontrar la tarea y si no lanzar error
    const tarea = tareas.find(tarea => tarea.id === id);

    if (!tarea) {
        throw new Error("NOT_FOUND");
    }

    tarea.completada = !tarea.completada;

    return tarea;
};

const eliminarTarea = async (id) => {

    const index = tareas.findIndex(tarea => tarea.id === id);

    if (index === -1) {
        throw new Error("NOT_FOUND");
    }

    tareas.splice(index, 1);
};

module.exports = {
    obtenerTodas,
    crearTarea,
    completarTarea,
    eliminarTarea
};
import {
    obtenerTareasAPI,
    crearTareaAPI,
    completarTareaAPI,
    eliminarTareaAPI
} from "./src/api/client.js";;

const form = document.getElementById("formulario");
const tarea = document.getElementById("tarea");
const numTotal = document.getElementById("num_total");
const numPendiente = document.getElementById("num_pendiente");
const numCompletada = document.getElementById("num_completada");
const listTarea = document.getElementById("lista");
const filtro = document.querySelectorAll("[data-filter]");
const msg = document.getElementById("msg_vacio");
const cambiarTema = document.getElementById("cambiar_tema");
const buscarTarea = document.getElementById("buscar_tarea");
const filtroPrioridad = document.getElementById("filtro_prioridad");
const prioridad = document.getElementById("prioridad");
const barraProgreso = document.getElementById("barra_progreso");
const porcentaje = document.getElementById("porcentaje");

const estadoCarga = document.getElementById("estado_carga");
const estadoError = document.getElementById("estado_error");

let busquedaActual = "";
let prioridadActual = "todas";
let filtroActual = "todas";

let tareasList = [];
let procesando = false;


/**
 * Gestiona el estado de carga de la aplicación.
 */
const mostrarCarga = (estado) => {

    procesando = estado;

    estadoCarga.hidden = !estado;

};


/**
 * Muestra un mensaje de error.
 */
const mostrarError = (mensaje) => {

    estadoError.textContent = mensaje;
    estadoError.hidden = false;

};


const ocultarError = () => {

    estadoError.hidden = true;

};


/**
 * Obtiene las tareas desde el backend.
 */
const loadTareas = async () => {

    tareasList = await obtenerTareasAPI();

    renderizarTareas();

};


/**
 * Carga inicial de la aplicación.
 */
const iniciarAplicacion = async () => {

    mostrarCarga(true);
    ocultarError();

    try {

        await loadTareas();

    } catch (error) {

        mostrarError(error.message);

    } finally {

        mostrarCarga(false);

    }

};


/**
 * Envía una nueva tarea al backend.
 */
form.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    if (procesando) {
        return;
    }

    const valor = tarea.value.trim();

    if (valor === "") {
        mostrarError("El nombre es obligatorio");
        return;
    }

    const new_tarea = {
        nombre: valor,
        prioridad: prioridad.value
    };

    mostrarCarga(true);
    ocultarError();

    try {

        await crearTareaAPI(new_tarea);

        tarea.value = "";

        await loadTareas();

    } catch (error) {

        mostrarError(error.message);

    } finally {

        mostrarCarga(false);

    }

});


/**
 * Muestra las tareas en el HTML
 * según los filtros seleccionados.
 */
const renderizarTareas = () => {

    listTarea.innerHTML = "";

    const tareasFiltradas = filtrarTareas();

    for (let i = 0; i < tareasFiltradas.length; i++) {

        const texto = tareasFiltradas[i];

        const li = document.createElement("li");
        li.classList.add("tarea_item");

        const span = document.createElement("span");
        span.textContent = texto.nombre;

        const etiquetaPrioridad = document.createElement("span");

        etiquetaPrioridad.textContent =
            texto.prioridad || "Sin prioridad";

        etiquetaPrioridad.style.fontSize = "12px";

        etiquetaPrioridad.style.color =
            texto.prioridad?.toLowerCase() === "alta" ? "#ef4444" :
            texto.prioridad?.toLowerCase() === "media" ? "#eab308" :
            "#22c55e";

        const completar = document.createElement("button");

        completar.type = "button";
        completar.classList.add("completar");

        completar.textContent =
            texto.completada ? "Desmarcar" : "Completar";

        if (texto.completada) {
            li.classList.add("tarea_completada");
        }

        completar.addEventListener("click", async () => {

            await completarTarea(texto.id);

        });

        const eliminar = document.createElement("button");

        eliminar.type = "button";
        eliminar.classList.add("eliminar");
        eliminar.textContent = "X";

        eliminar.addEventListener("click", async () => {

            await eliminarTarea(texto.id);

        });

        li.appendChild(span);
        li.appendChild(etiquetaPrioridad);
        li.appendChild(completar);
        li.appendChild(eliminar);

        listTarea.appendChild(li);

    }

    msg.hidden = tareasFiltradas.length > 0;

    actualizarEstadisticas();

};


/**
 * Modifica el estado de una tarea en el backend.
 */
const completarTarea = async (id) => {

    if (procesando) {
        return;
    }

    mostrarCarga(true);
    ocultarError();

    try {

        await completarTareaAPI(id);

        await loadTareas();

    } catch (error) {

        mostrarError(error.message);

    } finally {

        mostrarCarga(false);

    }

};


/**
 * Elimina una tarea del backend.
 *
 * @param {number} id - Identificador de la tarea.
 */
const eliminarTarea = async (id) => {

    if (procesando) {
        return;
    }

    mostrarCarga(true);
    ocultarError();

    try {

        await eliminarTareaAPI(id);

        await loadTareas();

    } catch (error) {

        mostrarError(error.message);

    } finally {

        mostrarCarga(false);

    }

};


/**
 * Filtra las tareas según su estado, prioridad
 * y texto de búsqueda.
 *
 * @returns {Array<Object>} Lista de tareas filtradas.
 */
const filtrarTareas = () => {

    const tareasFiltradas = [];

    for (let i = 0; i < tareasList.length; i++) {

        const texto = tareasList[i];

        if (!texto.nombre.toLowerCase().includes(busquedaActual)) {
            continue;
        }

        if (prioridadActual !== "todas" &&
            texto.prioridad?.toLowerCase() !== prioridadActual.toLowerCase()) {
            continue;
        }

        if (filtroActual === "todas") {
            tareasFiltradas.push(texto);
        }

        if (filtroActual === "completadas" && texto.completada) {
            tareasFiltradas.push(texto);
        }

        if (filtroActual === "pendientes" && !texto.completada) {
            tareasFiltradas.push(texto);
        }

    }

    return tareasFiltradas;

};


for (let i = 0; i < filtro.length; i++) {

    const boton = filtro[i];

    boton.addEventListener("click", () => {

        filtroActual = boton.dataset.filter;

        renderizarTareas();

    });

}


/**
 * Calcula y actualiza las estadísticas.
 */
const actualizarEstadisticas = () => {

    const total = tareasList.length;
    let completadas = 0;

    for (let i = 0; i < tareasList.length; i++) {

        if (tareasList[i].completada) {
            completadas++;
        }

    }

    const pendientes = total - completadas;

    numTotal.textContent = total;
    numCompletada.textContent = completadas;
    numPendiente.textContent = pendientes;

    actualizarProgreso(total, completadas);

};


const actualizarProgreso = (total, completadas) => {

    const progreso = total === 0
        ? 0
        : Math.round((completadas / total) * 100);

    barraProgreso.style.width = progreso + "%";

    porcentaje.textContent = progreso + "% completado";

};


/**
 * Cambia el tema visual de la aplicación.
 */
const actualizarTema = () => {

    const modoDia = document.body.classList.contains("modo_dia");

    cambiarTema.textContent = modoDia
        ? "🌙 Modo noche"
        : "☀️ Modo día";

};


actualizarTema();


cambiarTema.addEventListener("click", () => {

    document.body.classList.toggle("modo_dia");

    actualizarTema();

});


filtroPrioridad.addEventListener("change", () => {

    prioridadActual = filtroPrioridad.value;

    renderizarTareas();

});


buscarTarea.addEventListener("input", () => {

    busquedaActual = buscarTarea.value.trim().toLowerCase();

    renderizarTareas();

});


iniciarAplicacion();
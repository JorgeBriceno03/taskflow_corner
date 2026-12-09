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
let busquedaActual = "";
const filtroPrioridad = document.getElementById("filtro_prioridad");
let prioridadActual = "todas";
const prioridad = document.getElementById("prioridad");
const barraProgreso = document.getElementById("barra_progreso");
const porcentaje = document.getElementById("porcentaje");
const tareasGuardadas = localStorage.getItem("tarea");
const tareasList = tareasGuardadas !== null ? JSON.parse(tareasGuardadas) : [];

let filtroActual = "todas";



/**
 * Guarda la lista de tareas en LocalStorage
 * para conservar los datos al recargar la página.
 */
const guardarTareas = () => {

    const tareasJson = JSON.stringify(tareasList);

    localStorage.setItem("tarea", tareasJson);

};

form.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const valor = tarea.value.trim();

    const new_tarea = {
    id: Date.now(),
    nombre: valor,
    completada: false,
    prioridad: prioridad.value
};

    tareasList.push(new_tarea);

    tarea.value = "";

    guardarTareas();

    loadTareas();

});


/**
 * Carga y muestra las tareas en el HTML
 * según los filtros seleccionados.
 * También actualiza las estadísticas.
 */
const loadTareas = () => {

    listTarea.innerHTML = "";

    const tareasFiltradas = filtrarTareas();

    for (let i = 0; i < tareasFiltradas.length; i++) {

        const texto = tareasFiltradas[i];

        const li = document.createElement("li");
        li.classList.add("tarea_item");

        const span = document.createElement("span");
        span.textContent = texto.nombre;

        const etiquetaPrioridad = document.createElement("span");

        etiquetaPrioridad.textContent = texto.prioridad || "Sin prioridad";

        etiquetaPrioridad.style.fontSize = "12px";

        etiquetaPrioridad.style.color =
            texto.prioridad === "alta" ? "#ef4444" :
            texto.prioridad === "media" ? "#eab308" :
            "#22c55e";

        const completar = document.createElement("button");
        completar.type = "button";
        completar.classList.add("completar");

        completar.textContent = texto.completada ? "Desmarcar" : "Completar";

        if (texto.completada) {
            li.classList.add("tarea_completada");
        }

        completar.addEventListener("click", () => {
            completarTarea(texto.id);
        });

        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.classList.add("eliminar");
        eliminar.textContent = "X";

        eliminar.addEventListener("click", () => {
            eliminarTarea(texto.id);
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

const completarTarea = (id) => {

    for (let i = 0; i < tareasList.length; i++) {

        if (tareasList[i].id === id) {

            tareasList[i].completada = !tareasList[i].completada;

            break;

        }

    }

    guardarTareas();

    loadTareas();

};

/**
 * Elimina una tarea mediante su identificador
 * y actualiza LocalStorage.
 *
 * @param {number} id - Identificador de la tarea.
 */
const eliminarTarea = (id) => {

    for (let i = 0; i < tareasList.length; i++) {

        if (tareasList[i].id === id) {

            tareasList.splice(i, 1);

            break;

        }

    }

    guardarTareas();

    loadTareas();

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
            texto.prioridad !== prioridadActual) {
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

        loadTareas();

    });

}

/**
 * Calcula y actualiza el número total de tareas,
 * tareas pendientes y tareas completadas.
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
 * Cambia el tema visual de la aplicación
 * entre modo día y modo noche.
 */
const actualizarTema = () => {

    const modoDia = document.body.classList.contains("modo_dia");

    cambiarTema.textContent = modoDia
        ? "🌙 Modo noche"
        : "☀️ Modo día";

    localStorage.setItem("tema", modoDia ? "dia" : "noche");

};

if (localStorage.getItem("tema") === "dia") {
    document.body.classList.add("modo_dia");
}

actualizarTema();

cambiarTema.addEventListener("click", () => {

    document.body.classList.toggle("modo_dia");

    actualizarTema();

});

filtroPrioridad.addEventListener("change", () => {

    prioridadActual = filtroPrioridad.value;

    loadTareas();

});

buscarTarea.addEventListener("input", () => {

    busquedaActual = buscarTarea.value.trim().toLowerCase();

    loadTareas();

});

loadTareas();
const form = document.getElementById("formulario");
const tarea = document.getElementById("tarea");
const numTotal = document.getElementById("num_total");
const numPendiente = document.getElementById("num_pendiente");
const numCompletada = document.getElementById("num_completada");
const listTarea = document.getElementById("lista");
const filtro = document.querySelectorAll("[data-filter]");
const msg = document.getElementById("msg_vacio")


let tareasList = [];
let tareasGuardadas = localStorage.getItem("tarea");
let filtroActual = "todas";

if (tareasGuardadas !== null){
    tareasList = JSON.parse(tareasGuardadas);
}

function guardarTareas() {

    let tareasJson = JSON.stringify(tareasList);

    localStorage.setItem("tarea", tareasJson);

}


form.addEventListener("submit", function(evento){
    evento.preventDefault();

    let valor = tarea.value.trim();

    let new_tarea = {
        id: Date.now(),
        nombre: valor,
        completada: false
    };

    tareasList.push(new_tarea)

    tarea.value = "";

    guardarTareas();

    loadTareas();

})


function loadTareas(){

    listTarea.innerHTML = "";

    let tareasFiltradas = filtrarTareas();


    for (let i = 0; i < tareasFiltradas.length; i++) {

        let texto = tareasFiltradas[i];

        let li = document.createElement("li");
        li.classList.add("tarea_item");



        let span = document.createElement("span");
        span.textContent = texto.nombre;



        let completar = document.createElement("button")
        completar.type = "button";
        completar.classList.add("completar")



        if (texto.completada === true) {
            completar.textContent = "Desmarcar";
            li.classList.add("tarea_completada");
        } else {
            completar.textContent = "Completar";
        }

        
    


        completar.addEventListener("click", function() {

            completarTarea(texto.id);

        });


        let eliminar = document.createElement("button")
        eliminar.type = "button";
        eliminar.classList.add("eliminar")
        eliminar.textContent= "X"

        eliminar.addEventListener("click", function(){

            eliminarTarea(texto.id);
        });

            li.appendChild(span);
            li.appendChild(completar);
            li.appendChild(eliminar)

            listTarea.appendChild(li);

        
    }

    if (tareasFiltradas.length > 0) {
                msg.hidden = true;
            } else {
                msg.hidden = false;
            }

    actualizarEstadisticas();
}

function completarTarea(id) {

    for (let i = 0; i < tareasList.length; i++) {

        if (tareasList[i].id === id) {

            if (tareasList[i].completada === true) {

                tareasList[i].completada = false;

            } else {

                tareasList[i].completada = true;

            }

            break;

        }
    }

    guardarTareas();

    loadTareas();

}

function eliminarTarea(id){

    for (let i = 0; i < tareasList.length; i++) {

        if (tareasList[i].id === id) {

            tareasList.splice(i, 1);

            break;

        }

    }

    guardarTareas();

    loadTareas();

}

function filtrarTareas() {

    let tareasFiltradas = [];

    for (let i = 0; i < tareasList.length; i++) {

        let texto = tareasList[i];

        if (filtroActual === "todas") {
            tareasFiltradas.push(texto);
        }

        if (filtroActual === "completadas" && texto.completada === true) {
            tareasFiltradas.push(texto);
        }

        if (filtroActual === "pendientes" && texto.completada === false) {
            tareasFiltradas.push(texto);
        }

    }

    return tareasFiltradas;

}

for (let i = 0; i < filtro.length; i++) {

    let boton = filtro[i];

    boton.addEventListener("click", function() {

        filtroActual = boton.dataset.filter;

        loadTareas();

    });
}

function actualizarEstadisticas() {

    let total = tareasList.length;
    let completadas = 0;

    for (let i = 0; i < tareasList.length; i++) {

        if (tareasList[i].completada === true) {
            completadas++;
        }

    }

    let pendientes = total - completadas;

    numTotal.textContent = total;
    numCompletada.textContent = completadas;
    numPendiente.textContent = pendientes;

}


loadTareas();





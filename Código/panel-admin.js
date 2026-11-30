const opciones = document.querySelectorAll(".opcion");
const secciones = document.querySelectorAll(".seccion");

const formularioGuia = document.querySelector("#formulario-guia");
const mensajeGuia = document.querySelector("#mensaje-guia");
const listaGuias = document.querySelector("#lista-guias");
const listaViajes = document.querySelector("#lista-viajes");

opciones.forEach(function(opcion) {
    opcion.addEventListener("click", function() {
        const nombreSeccion = opcion.dataset.seccion;

        secciones.forEach(function(seccion) {
            seccion.hidden = true;
        });

        document.querySelector("#" + nombreSeccion).hidden = false;

        opciones.forEach(function(boton) {
            boton.classList.remove("activa");
        });

        opcion.classList.add("activa");

        if (nombreSeccion === "guias") {
            mostrarGuias();
        }

        if (nombreSeccion === "viajes") {
            mostrarViajes();
        }
    });
});

formularioGuia.addEventListener("submit", function(event) {
    event.preventDefault();

    const guia = {
        nombre: document.querySelector("#nombre-guia").value.trim(),
        departamento: document.querySelector("#departamento-guia").value,
        idioma: document.querySelector("#idioma-guia").value,
        recorrido: document.querySelector("#recorrido-guia").value,
        telefono: document.querySelector("#telefono-guia").value.trim()
    };

    let guiasGuardados = JSON.parse(localStorage.getItem("guias")) || [];

    guiasGuardados.push(guia);

    localStorage.setItem("guias", JSON.stringify(guiasGuardados));

    mensajeGuia.innerHTML = "<p>¡Guía registrado correctamente!</p>";

    formularioGuia.reset();

    mostrarGuias();
});

function mostrarGuias() {
    const guiasGuardados = JSON.parse(localStorage.getItem("guias")) || [];

    listaGuias.innerHTML = "";

    if (guiasGuardados.length === 0) {
        listaGuias.innerHTML = `
            <tr>
                <td colspan="6">Todavía no hay guías registrados.</td>
            </tr>
        `;
    } else {
        guiasGuardados.forEach(function(guia, indice) {
            listaGuias.innerHTML += `
                <tr>
                    <td>${guia.nombre}</td>
                    <td>${guia.departamento}</td>
                    <td>${guia.idioma}</td>
                    <td>${guia.recorrido}</td>
                    <td>${guia.telefono}</td>
                    <td>
                        <button class="eliminar-guia" data-indice="${indice}">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    }
}

listaGuias.addEventListener("click", function(event) {
    if (event.target.classList.contains("eliminar-guia")) {
        const indice = Number(event.target.dataset.indice);

        let guiasGuardados = JSON.parse(localStorage.getItem("guias")) || [];

        guiasGuardados.splice(indice, 1);

        localStorage.setItem("guias", JSON.stringify(guiasGuardados));

        mostrarGuias();
    }
});

function mostrarViajes() {
    const viajesGuardados = JSON.parse(localStorage.getItem("viajes")) || [];

    listaViajes.innerHTML = "";

    if (viajesGuardados.length === 0) {
        listaViajes.innerHTML = `
            <tr>
                <td colspan="5">Todavía no hay solicitudes de viaje.</td>
            </tr>
        `;
    } else {
        viajesGuardados.forEach(function(viaje) {
            listaViajes.innerHTML += `
                <tr>
                    <td>${viaje.destino}</td>
                    <td>${viaje.fecha}</td>
                    <td>${viaje.personas}</td>
                    <td>${viaje.duracion}</td>
                    <td>${viaje.presupuesto} Bs</td>
                </tr>
            `;
        });
    }
}

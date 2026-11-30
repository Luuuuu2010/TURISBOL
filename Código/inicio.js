
const guias = [
    {
        nombre: "Carlos Mendoza",
        departamento: "Chuquisaca",
        idioma: "Español",
        recorrido: "Cultural",
        telefono: "000-000-001"
    },
    {
        nombre: "María Fernández",
        departamento: "La Paz",
        idioma: "Inglés",
        recorrido: "Aventura",
        telefono: "000-000-002"
    },
    {
        nombre: "Juan Pérez",
        departamento: "Santa Cruz",
        idioma: "Portugués",
        recorrido: "Naturaleza",
        telefono: "000-000-003"
    },
    {
        nombre: "Ana López",
        departamento: "Cochabamba",
        idioma: "Español",
        recorrido: "Histórico",
        telefono: "000-000-004"
    },
    {
        nombre: "Pedro Rojas",
        departamento: "Potosí",
        idioma: "Francés",
        recorrido: "Cultural",
        telefono: "000-000-005"
    }
];

const formularioGuias = document.querySelector("#formulario-guias");
const resultadoGuias = document.querySelector("#resultado-guias");

const formularioViaje = document.querySelector("#formulario-viaje");
const resultadoViaje = document.querySelector("#resultado-viaje");

formularioGuias.addEventListener("submit", function(event) {
    event.preventDefault();

    const departamento = formularioGuias.querySelectorAll("select")[0].value;
    const idioma = formularioGuias.querySelectorAll("select")[1].value;
    const recorrido = formularioGuias.querySelectorAll("select")[2].value;

    if (departamento === "Selecciona un departamento" ||
        idioma === "Selecciona un idioma" ||
        recorrido === "Selecciona un recorrido") {

        resultadoGuias.innerHTML = "<p>Completa todos los campos para buscar un guía.</p>";

    } else {

        const guiasGuardados = JSON.parse(localStorage.getItem("guias")) || [];

        const todosLosGuias = guias.concat(guiasGuardados);

        const encontrados = todosLosGuias.filter(function(guia) {
            return guia.departamento === departamento &&
                   guia.idioma === idioma &&
                   guia.recorrido === recorrido;
        });

        if (encontrados.length > 0) {

            resultadoGuias.innerHTML = "<h3>Guías encontrados:</h3>";

            encontrados.forEach(function(guia) {
                resultadoGuias.innerHTML += `
                    <div class="tarjeta">
                        <h3>${guia.nombre}</h3>
                        <p>Departamento: ${guia.departamento}</p>
                        <p>Idioma: ${guia.idioma}</p>
                        <p>Recorrido: ${guia.recorrido}</p>
                        <p>Teléfono: ${guia.telefono}</p>
                    </div>
                `;
            });

        } else {
            resultadoGuias.innerHTML = "<p>No encontramos guías con esas características.</p>";
        }
    }
});

formularioViaje.addEventListener("submit", function(event) {
    event.preventDefault();

    const campos = formularioViaje.querySelectorAll("input");

    const datos = Array.from(campos).map(function(campo) {
        return campo.value.trim();
    });

    const destino = datos[0];
    const fecha = datos[1];
    const personas = datos[2];
    const duracion = datos[3];
    const presupuesto = datos[4];

    if (destino === "" || fecha === "" || personas === "" ||
        duracion === "" || presupuesto === "") {

        resultadoViaje.innerHTML = "<p>Por favor, completa todos los campos.</p>";

    } else if (personas < 1 || presupuesto < 0) {

        resultadoViaje.innerHTML = "<p>Revisa la cantidad de personas y el presupuesto.</p>";

    } else {

        const viaje = {
            destino: destino,
            fecha: fecha,
            personas: personas,
            duracion: duracion,
            presupuesto: presupuesto
        };

        let viajesGuardados = JSON.parse(localStorage.getItem("viajes")) || [];

        viajesGuardados.push(viaje);

        localStorage.setItem("viajes", JSON.stringify(viajesGuardados));

        resultadoViaje.innerHTML = `
            <h3>¡Tu viaje fue registrado!</h3>
            <p>Destino: ${destino}</p>
            <p>Fecha: ${fecha}</p>
            <p>Personas: ${personas}</p>
            <p>Duración: ${duracion}</p>
            <p>Presupuesto: ${presupuesto} Bs</p>
        `;

        formularioViaje.reset();
    }
});

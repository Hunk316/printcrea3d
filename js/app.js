//==============================
// PrintCrea3D
// app.js
//==============================

const btnCalcular = document.getElementById("btnCalcular");
const btnAgregar = document.getElementById("btnAgregar");
const contenedor = document.getElementById("contenedorPiezas");
const CLAVE_HISTORIAL =
"printcrea3d_historial";

const LIMITE_HISTORIAL = 5;
//=====================================
// FORMATEAR TIEMPO
//=====================================

function formatearTiempo(horasDecimales){

const dias =
    Math.floor(horasDecimales / 24);

const horas =
    Math.floor(horasDecimales % 24);

const minutos =
    Math.round(
        (horasDecimales % 1) * 60
    );

let resultado = "";

if(dias > 0){

    resultado +=
        dias + " d ";

}

if(horas > 0 || dias > 0){

    resultado +=
        horas + " h ";

}

resultado +=
    minutos + " min";

return resultado;
}

//=====================================
// GUARDAR COTIZACIÓN EN HISTORIAL
//=====================================

function guardarEnHistorial(

nombre,

tiempo,

total,

ganancia

){

const historialGuardado =

    localStorage.getItem(
        CLAVE_HISTORIAL
    );


let historial = [];


if(historialGuardado){

    try{

        historial =
            JSON.parse(
                historialGuardado
            );

    }catch(error){

        historial = [];

    }

}


const nuevaCotizacion = {

    nombre:
        nombre || "Pieza sin nombre",

    tiempo:
        tiempo,

    total:
        total,

    ganancia:
        ganancia,

    fecha:
        new Date().toISOString()

};


// La cotización nueva aparece primero

historial.unshift(
    nuevaCotizacion
);


// Conservar solo las últimas 5

historial =
    historial.slice(
        0,
        LIMITE_HISTORIAL
    );


localStorage.setItem(

    CLAVE_HISTORIAL,

    JSON.stringify(
        historial
    )

);


mostrarHistorial();
}

//=====================================
// MOSTRAR HISTORIAL
//=====================================

function mostrarHistorial(){

const lista =

    document.getElementById(
        "listaHistorial"
    );


const historialGuardado =

    localStorage.getItem(
        CLAVE_HISTORIAL
    );


let historial = [];


if(historialGuardado){

    try{

        historial =
            JSON.parse(
                historialGuardado
            );

    }catch(error){

        historial = [];

    }

}


lista.innerHTML = "";


if(historial.length === 0){

    lista.innerHTML = `

        <p class="historial-vacio">

            Aún no hay cotizaciones guardadas.

        </p>

    `;

}else{

    historial.forEach(

        registro => {

            const tarjeta =

                document.createElement(
                    "div"
                );


            tarjeta.className =

                "registro-historial";

tarjeta.innerHTML = `

<div class="registro-historial-header">

    <div class="nombre-historial">

        ${registro.nombre}

    </div>

<button
    type="button"
    class="eliminar"
    title="Eliminar esta cotización">

    🗑

</button>

</div>

<div class="dato-historial">

                    <span>

                        Tiempo de impresión

                    </span>

                    <strong>

                        ${registro.tiempo}

                    </strong>

                </div>

                <div class="dato-historial">

                    <span>

                        Total costo

                    </span>

                    <strong>

                        ${dinero(
                            registro.total
                        )}

                    </strong>

                </div>

            `;


            lista.appendChild(
                tarjeta
            );
tarjeta

.querySelector(
".eliminar"
)

.addEventListener(

"click",

() => {

    eliminarRegistro(
        registro.fecha
    );

}

);

        }

    );

}


const gananciaTotal =

    historial.reduce(

        (
            acumulado,
            registro
        ) => {

            const gananciaRegistro =

                Number(
                    registro.ganancia
                ) || 0;


            return (

                acumulado

                +

                gananciaRegistro

            );

        },

        0

    );


document

    .getElementById(
        "gananciaAcumulada"
    )

    .textContent =

    dinero(
        gananciaTotal
    );
}

//=====================================
// ELIMINAR UN REGISTRO
//=====================================

function eliminarRegistro(fecha){

const confirmar =

    confirm(
        "¿Eliminar esta cotización?"
    );


if(!confirmar){

    return;

}


const historialGuardado =

    localStorage.getItem(
        CLAVE_HISTORIAL
    );


let historial = [];


if(historialGuardado){

    try{

        historial =

            JSON.parse(
                historialGuardado
            );

    }catch(error){

        historial = [];

    }

}


historial =

    historial.filter(

        registro =>

            registro.fecha !== fecha

    );


localStorage.setItem(

    CLAVE_HISTORIAL,

    JSON.stringify(
        historial
    )

);


mostrarHistorial();
}

//=====================================
// LIMPIAR TODO EL HISTORIAL
//=====================================

function limpiarHistorial(){

const confirmar =

    confirm(

        "¿Eliminar todas las cotizaciones del historial?"

    );


if(!confirmar){

    return;

}


localStorage.removeItem(

    CLAVE_HISTORIAL

);


mostrarHistorial();
}


btnCalcular.addEventListener("click", calcular);
btnAgregar.addEventListener("click", agregarPieza);

const btnLimpiarHistorial =

document.getElementById(
    "btnLimpiarHistorial"
);

btnLimpiarHistorial

.addEventListener(

"click",

limpiarHistorial

);

function dinero(valor){
    return "$" + Math.round(valor).toLocaleString("es-CO");
}

function calcular(){

    let pesoTotal = 0;
    let horasTotales = 0;

    document.querySelectorAll(".pieza").forEach(pieza=>{

        const dias = parseFloat(pieza.querySelector(".dias").value)||0;
        const horas = parseFloat(pieza.querySelector(".horas").value)||0;
        const minutos = parseFloat(pieza.querySelector(".minutos").value)||0;
        const peso = parseFloat(pieza.querySelector(".peso").value)||0;

        pesoTotal += peso;

        horasTotales +=
            (dias*24)+
            horas+
            (minutos/60);

    });

    const precioFilamento =
        parseFloat(document.getElementById("precioFilamento").value)||0;

    const precioEnergia =
        parseFloat(document.getElementById("precioEnergia").value)||0;

    const consumo =
        parseFloat(document.getElementById("consumo").value)||0;

    const perdidaFilamento =
        parseFloat(document.getElementById("perdidaFilamento").value)||0;

    const perdidaEnergia =
        parseFloat(document.getElementById("perdidaEnergia").value)||0;

    const extras =
        parseFloat(document.getElementById("extras").value)||0;

    const porcentajeGanancia =
        parseFloat(document.getElementById("ganancia").value)||0;

    // Fórmulas del Excel

    const gastoFilamento =
        (pesoTotal*precioFilamento)/1000;

    const perdidasFilamento =
        gastoFilamento*(perdidaFilamento/100);

    const gastoEnergia =
        (consumo/1000)*
        horasTotales*
        precioEnergia;

    const perdidasEnergia =
        gastoEnergia*(perdidaEnergia/100);

    const costoFabricacion =
        gastoFilamento+
        perdidasFilamento+
        gastoEnergia+
        perdidasEnergia+
        extras;

    const ganancia =
        costoFabricacion*
        (porcentajeGanancia/100);

    const total =
        costoFabricacion+
        ganancia;

    // Mostrar resultados

    document.getElementById("tiempoTotal").textContent =
        horasTotales.toFixed(2)+" h";

    document.getElementById("pesoTotal").textContent =
        pesoTotal.toFixed(0)+" g";

    document.getElementById("costoFilamento").textContent =
        dinero(gastoFilamento);

    document.getElementById("costoPerdidaFilamento").textContent =
        dinero(perdidasFilamento);

    document.getElementById("costoEnergia").textContent =
        dinero(gastoEnergia);

    document.getElementById("costoPerdidaEnergia").textContent =
        dinero(perdidasEnergia);

    document.getElementById("costoExtras").textContent =
        dinero(extras);

    document.getElementById("costoFabricacion").textContent =
        dinero(costoFabricacion);

    document.getElementById("valorGanancia").textContent =
        dinero(ganancia);

    document.getElementById("precioFinal").textContent =
        dinero(total);
const primeraPieza =

document.querySelector(
    ".pieza"
);

const nombrePieza =

primeraPieza

?.querySelector(
    ".nombre-pieza"
)

?.value

.trim()

||

"Pieza sin nombre";

guardarEnHistorial(

    nombrePieza,

    formatearTiempo(
        horasTotales
    ),

    total,

    ganancia

);

}

//=====================================
// Agregar pieza
//=====================================

function agregarPieza(){

    const numero =
        document.querySelectorAll(".pieza").length+1;

    const div=document.createElement("div");

    div.className="pieza";

    div.innerHTML=`

<div class="pieza-header">

    <div class="titulo-pieza">

        <h3>Pieza ${numero}</h3>

        <input
            type="text"
            class="nombre-pieza"
            placeholder="Nombre de la pieza">

    </div>

    <button
        class="eliminar"
        type="button">

        🗑

    </button>

</div>
    <div class="fila">

        <div>

            <label>Días</label>

            <input type="number"
                   class="dias"
                   value="0">

        </div>

        <div>

            <label>Horas</label>

            <input type="number"
                   class="horas"
                   value="0">

        </div>

        <div>

            <label>Minutos</label>

            <input type="number"
                   class="minutos"
                   value="0">

        </div>

    </div>

    <label>

        Peso (g)

    </label>

    <input
        class="peso"
        type="number"
        value="0">

    `;

    div.querySelector(".eliminar")
        .addEventListener("click",()=>{

            div.remove();

        });

    contenedor.appendChild(div);

}

document.querySelectorAll(".eliminar")
.forEach(b=>{

    b.addEventListener("click",()=>{

        b.closest(".pieza").remove();

    });

});

// No guardar cotización automáticamente al abrir

mostrarHistorial();
//=====================================
// ACORDEÓN CONFIGURACIÓN
//=====================================

const toggleConfiguracion =
document.getElementById("toggleConfiguracion");

const contenidoConfiguracion =
document.getElementById("contenidoConfiguracion");

const iconoConfiguracion =
document.getElementById("iconoConfiguracion");

toggleConfiguracion.addEventListener("click",()=>{

    const cerrado =
        contenidoConfiguracion.classList.toggle("oculto");

    iconoConfiguracion.textContent =
        cerrado ? "▶" : "▼";

});
//=====================================
// ACORDEÓN RESUMEN
//=====================================

const toggleResumen =
document.getElementById("toggleResumen");

const contenidoResumen =
document.getElementById("contenidoResumen");

const iconoResumen =
document.getElementById("iconoResumen");

toggleResumen.addEventListener("click", () => {

    const cerrado =
        contenidoResumen.classList.toggle("oculto");

    iconoResumen.textContent =
        cerrado ? "▶" : "▼";

});
//=====================================
// ACORDEÓN HISTORIAL
//=====================================

const toggleHistorial =

document.getElementById(
    "toggleHistorial"
);

const contenidoHistorial =

document.getElementById(
    "contenidoHistorial"
);
const iconoHistorial =

document.getElementById(
    "iconoHistorial"
);

toggleHistorial.addEventListener(

"click",

() => {

    const cerrado =

        contenidoHistorial

        .classList

        .toggle(
            "oculto"
        );


    iconoHistorial.textContent =

        cerrado

        ? "▶"

        : "▼";

}
);

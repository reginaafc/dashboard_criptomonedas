let datos = [];
window.onload = obtener_datos;

async function obtener_datos() {
    const mensaje = document.getElementById("mensaje_cargando");
    const tabla = document.getElementById("contenedor_carga");
    mensaje.style.display = "block";
    tabla.style.display = "none";
    
    try {
        const respuesta = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false");
        
        if (!respuesta.ok) {
            throw new Error("Error al conectar con el servidor");
        }

        // Meter respuesta a JSON en datos
        datos = await respuesta.json();
        //console.table(datos);
        llenar_tabla(datos);

    } catch (error) {
        // Error
        console.error("Hubo un problema:", error);
        mensaje.textContent = "Ups, error!";
        
    } finally {
        // Ocultar mensaje 
        mensaje.style.display = "none";
        tabla.style.display = "block";
    }
}

function llenar_tabla(datos) {
    const cuerpo = document.getElementById("cuerpo_tabla");
    cuerpo.innerHTML = ""; // Limpiar

    datos.forEach(moneda => {
        // Crear fila
        const tr = document.createElement("tr");

        // Celda imagen
        const tdImg = document.createElement("td");
        const img = document.createElement("img");
        img.src = moneda.image;
        img.width = 25; 
        tdImg.appendChild(img);

        // Nombre
        const tdNombre = document.createElement("td");
        tdNombre.textContent = `${moneda.name} - ${moneda.symbol.toUpperCase()}`;

        // Precio actual
        const tdPrecio = document.createElement("td");
        tdPrecio.textContent = `$${moneda.current_price.toLocaleString()}`;
        
        // Cambio 24
        const tdPorcentaje = document.createElement("td");
        const valor = moneda.price_change_percentage_24h;
        tdPorcentaje.textContent = `${valor.toFixed(2)}%`;

        // Lógica de colores
        if(valor > 0){
            tdPorcentaje.style.color = "green";
        } else {
            tdPorcentaje.style.color = "red";
        }

        // Ensamblar
        tr.appendChild(tdImg);
        tr.appendChild(tdNombre);
        tr.appendChild(tdPrecio);
        tr.appendChild(tdPorcentaje);

        cuerpo.appendChild(tr);
    });

    // No coincidencias
    if (datos.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 4; 
        td.textContent = "No se encontraron coincidencias";
        td.style.textAlign = "center";
        tr.appendChild(td);
        cuerpo.appendChild(tr);
    }
}

// Buscador
const buscador = document.getElementById("buscador");
buscador.addEventListener("input", (evento) => {
    const texto = evento.target.value.toLowerCase();
    filtrar(texto);
});

function filtrar(texto){
    const datos_filtrados = datos.filter(moneda => {
        return moneda.name.toLowerCase().includes(texto) || 
               moneda.symbol.toLowerCase().includes(texto);
    });

    llenar_tabla(datos_filtrados)
}
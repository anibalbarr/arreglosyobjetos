const mostrarPropiedades = (propiedades, contenedorId, limite) => {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) return;

    // Seleccionamos solo 3 si hay límite, si no, mostramos todo el arreglo
    const propiedadesAMostrar = limite ? propiedades.slice(0, limite) : propiedades;

    let html = "";
    for (const p of propiedadesAMostrar) {
        html += `
        <div class="col-md-4 mb-4">
            <div class="card h-100">
                <img src="${p.src}" class="card-img-top" alt="Imagen de la propiedad" />
                <div class="card-body">
                    <h5 class="card-title">${p.nombre}</h5>
                    <p class="card-text">${p.descripcion}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${p.ubicacion}</p>
                    <p><i class="fas fa-bed"></i> ${p.habitaciones} Habitaciones</p>
                    <p><i class="fas fa-dollar-sign"></i> ${p.costo.toLocaleString()}</p>
                    
                    <p class="${p.smoke ? 'text-success' : 'text-danger'}">
                        <i class="fas ${p.smoke ? 'fa-smoking' : 'fa-smoking-ban'}"></i> 
                        ${p.smoke ? 'Permitido fumar' : 'No se permite fumar'}
                    </p>
                    
                    <p class="${p.pets ? 'text-success' : 'text-danger'}">
                        <i class="fas ${p.pets ? 'fa-paw' : 'fa-ban'}"></i> 
                        ${p.pets ? 'Mascotas permitidas' : 'No se permiten mascotas'}
                    </p>
                </div>
            </div>
        </div>`;
    }
    contenedor.innerHTML = html;
};
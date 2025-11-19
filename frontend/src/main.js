const API = "http://localhost:3000/libros";

document.addEventListener("DOMContentLoaded", cargarLibros);

// ------------------------------------------------------
// PROMESA PERSONALIZADA PARA TODAS LAS PETICIONES
// ------------------------------------------------------
function apiRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    fetch(url, options)
      .then(res => {
        if (!res.ok) {
          reject("Error HTTP: " + res.status);
        }
        return res.json();
      })
      .then(data => resolve(data))
      .catch(err => reject("Error en fetch: " + err));
  });
}

// ------------------------------------------------------
// GET: Cargar libros
// ------------------------------------------------------
function cargarLibros() {
  apiRequest(API)
    .then(libros => mostrarLibros(libros))
    .catch(err => console.error("Error cargando libros:", err));
}

function mostrarLibros(libros) {
  const contenedor = document.getElementById("listaLibros");
  contenedor.innerHTML = "";

  libros.forEach(l => {
    contenedor.innerHTML += `
      <div class="col-md-6">
          <div class="card shadow-sm animate__animated animate__fadeInUp">
              <div class="card-body">

                  <h5 class="fw-bold">${l.titulo}</h5>
                  <p class="text-muted m-0">Autor: <b>${l.autor}</b></p>

                  <div class="mt-2">
                      <span class="badge text-bg-primary badge-custom">
                          Calificación: ${l.calificacion ?? "N/A"}
                      </span>
                  </div>

                  <div class="mt-3">
                      <label class="form-label fw-semibold">Progreso</label>
                      <div class="progress">
                          <div class="progress-bar bg-success" style="width: ${l.progreso}%"></div>
                      </div>
                  </div>

                  <p class="mt-3 small text-secondary">${l.recomendacion ?? ""}</p>

                  <button onclick="eliminarLibro('${l._id}')" class="btn btn-danger btn-sm mt-3 w-100">
                      <i class="bi bi-trash"></i> Eliminar
                  </button>
              </div>
          </div>
      </div>
    `;
  });
}

// ------------------------------------------------------
// POST: Guardar un libro
// ------------------------------------------------------
document.getElementById("formLibro").addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    titulo: titulo.value,
    autor: autor.value,
    fechaInicio: fechaInicio.value,
    fechaFin: fechaFin.value,
    calificacion: Number(calificacion.value),
    progreso: Number(progreso.value)
  };

  apiRequest(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(() => {
      this.reset();
      cargarLibros();
    })
    .catch(err => console.error("Error guardando:", err));
});

// ------------------------------------------------------
// DELETE: Eliminar libro
// ------------------------------------------------------
function eliminarLibro(id) {
  apiRequest(`${API}/${id}`, { method: "DELETE" })
    .then(() => cargarLibros())
    .catch(err => console.error("Error eliminando:", err));
}

// ------------------------------------------------------
// (OPCIONAL) PUT: Actualizar libro desde un modal
// ------------------------------------------------------
// Si más adelante quieres agregar un modal bonito de Bootstrap,
// yo te lo hago igual de profesional que el código de arriba.
// Solo dímelo.

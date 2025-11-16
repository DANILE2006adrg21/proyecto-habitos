const API = "http://localhost:3000/libros";


document.addEventListener("DOMContentLoaded", cargarLibros);

// GET - Consultar libros
function cargarLibros() {
  fetch(API)
    .then(res => res.json())
    .then(libros => {
      const div = document.getElementById("listaLibros");
      div.innerHTML = "";

      libros.forEach(l => {
        div.innerHTML += `
          <div class="card">
            <h3>${l.titulo}</h3>
            <p><b>Autor:</b> ${l.autor}</p>
            <p><b>Progreso:</b> ${l.progreso}%</p>
            <p><b>Recomendación:</b> ${l.recomendacion}</p>
            <button onclick="eliminarLibro('${l._id}')">Eliminar</button>
          </div>
        `;
      });
    });
}

// POST - Crear libro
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

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(() => {
      cargarLibros();
      this.reset();
    });
});

// DELETE - Eliminar libro
window.eliminarLibro = function(id) {
  fetch(`${API}/${id}`, {
    method: "DELETE"
  }).then(() => cargarLibros());
};

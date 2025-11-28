document.getElementById("reviewForm")?.addEventListener("submit", function(event) {
  event.preventDefault();

  const title = document.getElementById("bookTitle").value;
  const user = document.getElementById("userName").value;
  const review = document.getElementById("userReview").value;

  const newReview = document.createElement("div");
  newReview.classList.add("review");
  newReview.innerHTML = `
    <h3>${title}</h3>
    <p><strong>Usuario:</strong> ${user}</p>
    <p>"${review}"</p>
  `;

  document.getElementById("feed").appendChild(newReview);

  document.getElementById("reviewForm").reset();
});

function toggleLista(id) {
  const lista = document.getElementById(id);
  if (lista) {
    lista.classList.toggle("oculto");
  }
}

function mostrarSeccion(id) {
  // Ocultar todas las secciones dentro de <main>
  document.querySelectorAll("main section").forEach(sec => {
    sec.style.display = "none";
  });

  // Mostrar solo la sección que corresponde al botón
  const seccion = document.getElementById(id);
  if (seccion) {
    seccion.style.display = "block";
  }
}

function scrollCarrusel(id, direction) {
  const carrusel = document.getElementById(id);
  if (carrusel) {
    // Calcula el ancho de un item (incluyendo el gap)
    const item = carrusel.querySelector('.item');
    const itemStyle = window.getComputedStyle(item);
    const itemWidth = item.offsetWidth + parseInt(itemStyle.marginRight || 0) + parseInt(itemStyle.marginLeft || 0);

    // Mueve el carrusel exactamente un item por clic
    carrusel.scrollBy({
      left: direction * itemWidth,
      behavior: 'smooth'
    });
  }
}


document.addEventListener("DOMContentLoaded", () => {
  fetch('../json/marvel.json')
    .then(response => response.json())
    .then(data => {
      criarCarousel("carouselVingadores", data.vingadores, "vingadores");
      criarCarousel("carouselQuarteto", data.quarteto, "quarteto");
      criarCarousel("carouselXmen", data.xmen, "xmen");
    })
    .catch(error => console.error("Erro ao carregar JSON:", error));
});

function criarCarousel(id, imagens, pasta) {
  const container = document.getElementById(id);
  if (!container) return;

  const existingTrack = container.querySelector(".carousel-track");
  if (existingTrack) existingTrack.remove();

  const track = document.createElement("div");
  track.classList.add("carousel-track");

  const imagensDuplicadas = [...imagens, ...imagens];
  imagensDuplicadas.forEach(imgNome => {
    const img = document.createElement("img");
    img.src = `../imagem/${pasta}/${imgNome}`; 
    img.alt = "Marvel personagem";
    track.appendChild(img);
  });

  container.appendChild(track);
}

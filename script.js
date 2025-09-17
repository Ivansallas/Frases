const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const indicators = document.querySelector(".indicators");

let index = 0;

// Criar bolinhas de navegação
images.forEach((_, i) => {
  const btn = document.createElement("button");
  if (i === 0) btn.classList.add("active");
  btn.addEventListener("click", () => showSlide(i));
  indicators.appendChild(btn);
});

const dots = document.querySelectorAll(".indicators button");

function showSlide(i) {
  index = (i + images.length) % images.length;
  slides.style.transform = `translateX(${-index * 100}%)`;
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

// Passar automaticamente a cada 4s
setInterval(() => showSlide(index + 1), 4000);

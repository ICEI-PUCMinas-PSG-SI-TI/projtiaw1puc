  document.addEventListener('DOMContentLoaded', () => {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
const typeWriter = document.getElementById('typewriter-text');
const text = 'Sobre a aplicação SIGNALS';
typeWriter.innerHTML = text;
typeWriter.style.setProperty('--characters', text.length);
const observerCallback = (entries) => {
  entries.forEach(entry =>{
    if(entry.isIntersecting) {
      entry.target.classList.add('visivel');
      observer.unobserve(entry.target);
    }
  });
};
const options ={
  rootMargin: '0px',
  threshold: 0.01
};
const observer = new IntersectionObserver(observerCallback, options);
document.querySelectorAll('.text .sobre').forEach((el) => {
  observer.observe(el);
})
let carregandoNavegacao = false;
function irComCarregamento(event, url) {
  const elementoClicado = event && event.target ? event.target : null;
  const link = elementoClicado ? elementoClicado.closest("a") : null;
  const destino = url || (link ? link.href : null);
  if (!destino || destino.startsWith("javascript:")) {
    return;
  }
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const overlay = document.getElementById("loading-overlay");
  if (overlay) {
    overlay.classList.remove("ativo");
    void overlay.offsetWidth; 
    overlay.classList.add("ativo");
  }
  carregandoNavegacao = true;
  setTimeout(() => {
    carregandoNavegacao = false;
    window.location.assign(destino);
  }, 350);
}
document.addEventListener("click", (event) => {
  if (carregandoNavegacao) return;
  const link = event.target.closest("a");
  if (!link) return;
  const rawHref = link.getAttribute("href");
  if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("javascript:") || link.target === "_blank") {
    return;
  }
  irComCarregamento(event, link.href);
});
window.addEventListener("pageshow", () => {
  carregandoNavegacao = false;
  const overlay = document.getElementById("loading-overlay");
  if (overlay) {
    overlay.classList.remove("ativo");
  }
});

});
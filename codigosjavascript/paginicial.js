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
});
const typeWriter = document.getElementById('typewriter-text');
const text = 'Sobre a aplicação SIGNALS';
typeWriter.innerHTML = text;
typeWriter.style.setProperty('--characters', text.length);

/*
const elementosAnimados = document.querySelectorAll(".fade-subindo, .sobre");
const observer = new IntersectionObserver (
  (entries) =>  {
    entries.forEach((entry) =>{
      if (entry.isIntersecting){
        entry.target.classList.add("visivel");
        observer.unobserve(entry.target);
      }
    });
  },
  {threshold: 0.15}
);
 elementos.forEach((el) => observer.observe(el));
 */
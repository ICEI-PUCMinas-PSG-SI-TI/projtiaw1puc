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

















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

const carrosselContainer = document.querySelector('.carousel-inner');
const exibirCarrossel = (eventos) => {
  if (!carrosselContainer) return;
  carrosselContainer.innerHTML = '';
  if (eventos.length === 0) {
    carrosselContainer.innerHTML = '<div class="carousel-item active"><div class="text-white p-5">Nenhum evento encontrado.</div></div>';
    return;
  }
  eventos.forEach((evento, index) => {
    const itemAtivo = index === 0 ? 'active' : '';
    carrosselContainer.innerHTML += `
      <div class="carousel-item ${itemAtivo}">
        <img src="${evento.imagemcarrossel}" class="d-block w-100" alt="${evento.titulo}">
        <div class="carousel-caption d-none d-md-block">
          <h5>${evento.titulo}</h5>
          <p>${evento.descricao}</p>
          <a href="${evento.link}" class="btn btn-primary" target="_blank">Saiba mais</a>
        </div>
      </div>
    `;
  });
};
const filtrarEventos = () => {
  const inputBusca = document.querySelector('.form-control'); 
  if (!inputBusca) return;
  const termoBusca = inputBusca.value.toLowerCase();
  fetch('http://localhost:3000/eventos')
    .then(response => response.json())
    .then(dados => {
      const eventosFiltrados = dados.filter(evento => 
        evento.titulo.toLowerCase().includes(termoBusca)
      );
      exibirCarrossel(eventosFiltrados);
    })
    .catch(error => console.error('Erro ao buscar dados:', error));
};
document.querySelector('.form-control')?.addEventListener('input', filtrarEventos);
});
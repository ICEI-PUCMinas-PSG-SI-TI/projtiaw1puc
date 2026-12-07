document.addEventListener("DOMContentLoaded", () => {
  const modalEl = document.getElementById("modalCandidatura");
  const vagaSelect = document.getElementById("vagaSelect");
  const formCandidatura = modalEl?.querySelector("form");
  const avisoCandidatura = document.getElementById("avisoCandidatura");
  modalEl?.addEventListener("show.bs.modal", (event) => {
    const gatilho = event.relatedTarget;
    const vagaEscolhida = gatilho?.getAttribute("data-vaga");
    if (vagaEscolhida && vagaSelect) {
      vagaSelect.value = vagaEscolhida;
    }
    avisoCandidatura?.classList.add("d-none");
  });
  formCandidatura?.addEventListener("submit", (event) => {
    event.preventDefault();
    const nome = document.getElementById("nomeInput")?.value.trim() || "candidato(a)";
    const vaga = vagaSelect?.value || "nossa equipe";
    if (avisoCandidatura) {
      avisoCandidatura.innerHTML = `Obrigado, <strong>${nome}</strong>! Sua candidatura para <strong>${vaga}</strong> foi registrada.`;
      avisoCandidatura.classList.remove("d-none");
    }
    formCandidatura.reset();
    if (vagaSelect) {
      vagaSelect.value = vaga;
    }
  });
});
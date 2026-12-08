"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const JSON_LOCAL_URL = "../json/eventos.json";
    const API_URL = "http://localhost:3000/eventos";
    const eventsGrid = document.getElementById("events-grid");
    const totalEventosSpan = document.getElementById("total-eventos");
    const paginaAtualSpan = document.getElementById("pagina-atual");
    const buscaHeader = document.getElementById("busca-header");
    const buscaEventos = document.getElementById("busca-eventos");
    const filtroCategoria = document.getElementById("filtro-categoria");
    const ordenarEventos = document.getElementById("ordenar-eventos");
    const filtroDatasInicial = document.getElementById("data-inicial");
    const filtroDatasFinal = document.getElementById("data-final");
    const checkboxesRecursos = Array.from(document.querySelectorAll('input[name="recurso"]'));
    const botaoLimpar = document.getElementById("limpar-filtros");
    const botaoAnterior = document.getElementById("pagina-anterior");
    const botaoProxima = document.getElementById("proxima-pagina");
    const modal = document.getElementById("modal-detalhes");
    const modalTitulo = document.getElementById("modal-titulo");
    const conteudoDetalhes = document.getElementById("conteudo-detalhes");
    const botaoFecharModal = document.getElementById("fechar-modal");
    const botaoFecharModalRodape = document.getElementById("fechar-modal-rodape");
    const mensagemApi = document.getElementById("mensagem-api");

    const ITENS_POR_PAGINA = 4;
    let todosEventos = [];
    let paginaAtual = 1;

    function normalizarRecursos(recursos) {
        if (Array.isArray(recursos)) return recursos;
        if (typeof recursos === "string") {
            return recursos.split(",").map((item) => item.trim()).filter(Boolean);
        }
        return [];
    }

    function formatarData(dataISO, dataOriginal) {
        if (!dataISO) return dataOriginal || "Data não informada";
        const [ano, mes, dia] = dataISO.split("-").map(Number);
        const data = new Date(ano, mes - 1, dia);
        return data.toLocaleDateString("pt-BR");
    }

    function criarElemento(tag, classe, texto) {
        const elemento = document.createElement(tag);
        if (classe) elemento.className = classe;
        if (texto !== undefined) elemento.textContent = texto;
        return elemento;
    }

    function obterBadge(recursos) {
        if (recursos.some((item) => item.toLowerCase().includes("libras"))) return "🤟";
        if (recursos.some((item) => item.toLowerCase().includes("legenda") || item.toLowerCase().includes("cart"))) return "💬";
        if (recursos.some((item) => item.toLowerCase().includes("audiodescrição"))) return "🔊";
        return "♿";
    }

    function preencherCategorias() {
        const categorias = [...new Set(todosEventos.map((evento) => evento.categoria).filter(Boolean))]
            .sort((a, b) => a.localeCompare(b, "pt-BR"));

        categorias.forEach((categoria) => {
            const option = document.createElement("option");
            option.value = categoria;
            option.textContent = categoria;
            filtroCategoria.appendChild(option);
        });
    }

    function obterEventosFiltrados() {
        const valorHeader = buscaHeader ? buscaHeader.value : "";
        const termo = (buscaEventos.value || valorHeader || "").trim().toLocaleLowerCase("pt-BR");
        const categoria = filtroCategoria.value;
        const recursosSelecionados = checkboxesRecursos.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
        const dataInicial = filtroDatasInicial.value;
        const dataFinal = filtroDatasFinal.value;
        const criterioOrdenacao = ordenarEventos ? ordenarEventos.value : "data-asc";

        const filtrados = todosEventos.filter((evento) => {
            const titulo = (evento.titulo || "").toLocaleLowerCase("pt-BR");
            const local = (evento.local || "").toLocaleLowerCase("pt-BR");
            const correspondeBusca = !termo || titulo.includes(termo) || local.includes(termo);
            const correspondeCategoria = !categoria || evento.categoria === categoria;
            const recursosEvento = normalizarRecursos(evento.recursosAcessibilidade);
            const correspondeRecursos = recursosSelecionados.every((recurso) => recursosEvento.includes(recurso));
            const dataEvento = evento.dataISO || "";
            const correspondeDataInicial = !dataInicial || (dataEvento && dataEvento >= dataInicial);
            const correspondeDataFinal = !dataFinal || (dataEvento && dataEvento <= dataFinal);

            return correspondeBusca && correspondeCategoria && correspondeRecursos && correspondeDataInicial && correspondeDataFinal;
        });

        return filtrados.sort((a, b) => {
            if (criterioOrdenacao === "data-desc") {
                return (b.dataISO || "").localeCompare(a.dataISO || "");
            }
            if (criterioOrdenacao === "titulo-asc") {
                return (a.titulo || "").localeCompare(b.titulo || "", "pt-BR");
            }
            if (criterioOrdenacao === "titulo-desc") {
                return (b.titulo || "").localeCompare(a.titulo || "", "pt-BR");
            }
            return (a.dataISO || "").localeCompare(b.dataISO || "");
        });
    }

    function adicionarLinhaDetalhe(container, rotulo, valor) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = `${rotulo}: `;
        p.append(strong, document.createTextNode(valor || "Não informado"));
        container.appendChild(p);
    }

    function abrirDetalhes(evento) {
        modalTitulo.textContent = evento.titulo || "Detalhes do evento";
        conteudoDetalhes.replaceChildren();
        adicionarLinhaDetalhe(conteudoDetalhes, "Categoria", evento.categoria);
        adicionarLinhaDetalhe(conteudoDetalhes, "Data", `${formatarData(evento.dataISO, evento.data)}${evento.horario ? ` - ${evento.horario}` : ""}`);
        adicionarLinhaDetalhe(conteudoDetalhes, "Local", evento.local);
        adicionarLinhaDetalhe(conteudoDetalhes, "Descrição", evento.descricao || "Evento com foco em acessibilidade e inclusão.");
        adicionarLinhaDetalhe(conteudoDetalhes, "Recursos de acessibilidade", normalizarRecursos(evento.recursosAcessibilidade).join(", "));
        if (typeof modal.showModal === "function") modal.showModal();
        else alert(`${evento.titulo}\n${evento.local}\n${normalizarRecursos(evento.recursosAcessibilidade).join(", ")}`);
    }

    function fecharModal() {
        if (typeof modal.close === "function" && modal.open) {
            modal.close();
        }
    }

    function criarCard(evento) {
        const recursos = normalizarRecursos(evento.recursosAcessibilidade);
        const card = criarElemento("article", "card");

        const wrapper = criarElemento("div", "image-wrapper");
        wrapper.appendChild(criarElemento("span", "resource-badge", obterBadge(recursos)));

        if (evento.imagem) {
            const img = criarElemento("img", "card-image");
            img.src = evento.imagem;
            img.alt = `Imagem ilustrativa do evento ${evento.titulo}`;
            img.loading = "lazy";
            img.onerror = () => {
                wrapper.replaceChildren(
                    criarElemento("span", "resource-badge", obterBadge(recursos)),
                    criarElemento("div", "image-placeholder", "IMAGEM DO EVENTO")
                );
            };
            wrapper.appendChild(img);
        } else {
            const placeholder = criarElemento("div", "image-placeholder");
            placeholder.appendChild(criarElemento("div", "cam-icon", "▧"));
            placeholder.appendChild(criarElemento("p", "", "IMAGEM DO EVENTO"));
            wrapper.appendChild(placeholder);
        }

        const corpo = criarElemento("div", "card-body");
        corpo.appendChild(criarElemento("h3", "", evento.titulo || "Evento sem título"));
        const data = `${formatarData(evento.dataISO, evento.data)}${evento.horario ? `, ${evento.horario}` : ""}`;
        const linhas = [["Data", data], ["Local", evento.local], ["Categoria", evento.categoria]];
        linhas.forEach(([rotulo, valor]) => adicionarLinhaDetalhe(corpo, rotulo, valor));

        const listaRecursos = criarElemento("div", "resource-list");
        recursos.forEach((recurso) => listaRecursos.appendChild(criarElemento("span", "resource-chip", recurso)));
        corpo.appendChild(listaRecursos);

        const botao = criarElemento("button", "btn-details", "Ver Detalhes");
        botao.type = "button";
        botao.addEventListener("click", () => abrirDetalhes(evento));

        card.append(wrapper, corpo, botao);
        return card;
    }

    function renderizarEventos() {
        const eventosFiltrados = obterEventosFiltrados();
        const totalPaginas = Math.max(1, Math.ceil(eventosFiltrados.length / ITENS_POR_PAGINA));
        paginaAtual = Math.min(paginaAtual, totalPaginas);
        const inicio = (paginaAtual - 1) * ITENS_POR_PAGINA;
        const eventosDaPagina = eventosFiltrados.slice(inicio, inicio + ITENS_POR_PAGINA);

        eventsGrid.replaceChildren();
        if (eventosDaPagina.length === 0) {
            eventsGrid.appendChild(criarElemento("p", "empty-state", "Nenhum evento encontrado. Ajuste ou limpe os filtros."));
        } else {
            eventosDaPagina.forEach((evento) => eventsGrid.appendChild(criarCard(evento)));
        }

        totalEventosSpan.textContent = `${eventosFiltrados.length} evento(s) encontrado(s)`;
        paginaAtualSpan.textContent = `Página ${paginaAtual} de ${totalPaginas}`;
        botaoAnterior.disabled = paginaAtual <= 1;
        botaoProxima.disabled = paginaAtual >= totalPaginas;
    }

    function sincronizarBuscas(origem, destino) {
        if (destino) destino.value = origem.value;
        paginaAtual = 1;
        renderizarEventos();
    }

    function limparFiltros() {
        if (buscaHeader) buscaHeader.value = "";
        buscaEventos.value = "";
        filtroCategoria.value = "";
        if (ordenarEventos) ordenarEventos.value = "data-asc";
        filtroDatasInicial.value = "";
        filtroDatasFinal.value = "";
        checkboxesRecursos.forEach((checkbox) => { checkbox.checked = false; });
        mensagemApi.hidden = true;
        paginaAtual = 1;
        renderizarEventos();
    }

    function validarIntervaloDatas() {
        if (filtroDatasInicial.value && filtroDatasFinal.value && filtroDatasInicial.value > filtroDatasFinal.value) {
            mensagemApi.hidden = false;
            mensagemApi.textContent = "A data inicial não pode ser posterior à data final.";
            return false;
        }
        mensagemApi.hidden = true;
        mensagemApi.textContent = "";
        return true;
    }

    async function carregarEventos() {
        try {
            let dados;
            try {
                const respostaLocal = await fetch(JSON_LOCAL_URL);
                if (!respostaLocal.ok) throw new Error("Arquivo local indisponível.");
                const jsonLocal = await respostaLocal.json();
                dados = Array.isArray(jsonLocal) ? jsonLocal : jsonLocal.eventos;
            } catch {
                const respostaApi = await fetch(API_URL);
                if (!respostaApi.ok) throw new Error(`A API retornou o status ${respostaApi.status}.`);
                dados = await respostaApi.json();
            }

            if (!Array.isArray(dados)) throw new Error("Os dados carregados não contêm uma lista de eventos.");

            todosEventos = dados.map((evento) => ({
                ...evento,
                recursosAcessibilidade: normalizarRecursos(evento.recursosAcessibilidade)
            }));
            mensagemApi.hidden = true;
            preencherCategorias();
            renderizarEventos();
        } catch (erro) {
            console.error("Erro ao carregar eventos:", erro);
            totalEventosSpan.textContent = "Não foi possível carregar os eventos";
            eventsGrid.replaceChildren(criarElemento("p", "empty-state", "Não foi possível carregar a lista de eventos."));
            mensagemApi.hidden = false;
            mensagemApi.textContent = `Falha ao carregar os eventos. ${erro.message}`;
        }
    }

    if (buscaHeader) {
        buscaHeader.addEventListener("input", () => sincronizarBuscas(buscaHeader, buscaEventos));
    }
    buscaEventos.addEventListener("input", () => sincronizarBuscas(buscaEventos, buscaHeader));
    filtroCategoria.addEventListener("change", () => { paginaAtual = 1; renderizarEventos(); });
    if (ordenarEventos) {
        ordenarEventos.addEventListener("change", () => { paginaAtual = 1; renderizarEventos(); });
    }
    checkboxesRecursos.forEach((checkbox) => checkbox.addEventListener("change", () => { paginaAtual = 1; renderizarEventos(); }));
    [filtroDatasInicial, filtroDatasFinal].forEach((campo) => campo.addEventListener("change", () => {
        if (validarIntervaloDatas()) { paginaAtual = 1; renderizarEventos(); }
    }));
    botaoLimpar.addEventListener("click", limparFiltros);
    botaoAnterior.addEventListener("click", () => {
        if (paginaAtual > 1) { paginaAtual -= 1; renderizarEventos(); }
    });
    botaoProxima.addEventListener("click", () => {
        paginaAtual += 1;
        renderizarEventos();
    });
    botaoFecharModal.addEventListener("click", fecharModal);
    botaoFecharModalRodape.addEventListener("click", fecharModal);
    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) fecharModal();
    });

    carregarEventos();
});
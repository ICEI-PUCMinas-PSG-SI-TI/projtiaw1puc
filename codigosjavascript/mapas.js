const API = "http://localhost:3000/locais";
const CHAVE_SALVOS = "signals-locais-salvos";

const ZOOM_INICIAL = 14;
const ZOOM_MIN = 12;
const ZOOM_MAX = 19;
const CENTRO_INICIAL = [-19.925, -43.94];

const lista = document.querySelector("#lista-locais");
const detalhes = document.querySelector("#detalhes");
const pesquisa = document.querySelector("#pesquisa");
const mensagem = document.querySelector("#mensagem");
const abaSalvos = document.querySelector("#aba-salvos");
const abaExplorar = document.querySelector("#aba-explorar");
const btnZoomMais = document.querySelector("#btn-zoom-mais");
const btnZoomMenos = document.querySelector("#btn-zoom-menos");
const btnCentralizar = document.querySelector("#btn-centralizar");
const btnAjuda = document.querySelector("#btn-ajuda");
const ajuda = document.querySelector("#ajuda");

let locais = [];
let salvos = lerSalvos();
let abaAtual = "explorar";
let selecionadoId = null;
const mapa = L.map("mapa", {
    zoomControl: false,
    minZoom: ZOOM_MIN,
    maxZoom: ZOOM_MAX
}).setView(CENTRO_INICIAL, ZOOM_INICIAL);
const camadaMarcadores = L.layerGroup().addTo(mapa);
const marcadores = new Map();

L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
    maxZoom: ZOOM_MAX,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(mapa);

function lerSalvos() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE_SALVOS));
        return Array.isArray(dados) ? dados.map(Number).filter(Number.isFinite) : [];
    } catch (erro) {
        return [];
    }
}

function guardarSalvos() {
    try {
        localStorage.setItem(CHAVE_SALVOS, JSON.stringify(salvos));
    } catch (erro) {
        console.error(erro);
    }
}

function alternarSalvo(id) {
    if (salvos.includes(id)) {
        salvos = salvos.filter((salvoId) => salvoId !== id);
    } else {
        salvos.push(id);
    }
    guardarSalvos();
    mostrarLocais();
}

function mostrarDetalhes(local) {
    detalhes.replaceChildren();

    const fechar = document.createElement("button");
    fechar.type = "button";
    fechar.className = "detalhes-fechar";
    fechar.setAttribute("aria-label", "Fechar detalhes");
    fechar.textContent = "×";
    fechar.addEventListener("click", () => {
        selecionadoId = null;
        detalhes.hidden = true;
        atualizarDestaque();
    });

    const titulo = document.createElement("h3");
    titulo.textContent = local.nome;

    const endereco = document.createElement("p");
    endereco.textContent = `${local.bairro} — ${local.cidade}`;

    const recursos = document.createElement("p");
    recursos.textContent = local.recursosAcessibilidade.length
        ? `Acessibilidade: ${local.recursosAcessibilidade.join(", ")}`
        : "Acessibilidade: informação não cadastrada.";

    detalhes.append(fechar, titulo, endereco, recursos);
    detalhes.hidden = false;
}

function selecionar(local) {
    selecionadoId = local.id;
    mostrarDetalhes(local);
    mapa.panTo([local.latitude, local.longitude]);
    atualizarDestaque();
}

function atualizarDestaque() {
    lista.querySelectorAll("[data-id]").forEach((elemento) => {
        const selecionado = Number(elemento.dataset.id) === selecionadoId;
        elemento.classList.toggle("selecionado", selecionado);
    });

    marcadores.forEach((marcador, id) => {
        const selecionado = id === selecionadoId;
        marcador.setStyle({
            color: selecionado ? "#c0392b" : "#5a1a1e",
            fillColor: selecionado ? "#ffd400" : "#c0392b",
            radius: selecionado ? 10 : 8
        });
    });
}

function criarCartao(local) {
    const cartao = document.createElement("div");
    cartao.className = "cartao";
    cartao.dataset.id = local.id;

    const corpo = document.createElement("button");
    corpo.type = "button";
    corpo.className = "cartao-corpo";
    corpo.addEventListener("click", () => selecionar(local));

    const foto = document.createElement("span");
    foto.className = "cartao-foto";
    foto.setAttribute("aria-hidden", "true");
    foto.innerHTML = '<i class="bi bi-image"></i>';

    const texto = document.createElement("span");
    texto.className = "cartao-texto";
    const nome = document.createElement("strong");
    nome.textContent = local.nome;
    const endereco = document.createElement("span");
    endereco.textContent = `${local.bairro} — ${local.cidade}`;
    texto.append(nome, endereco);

    corpo.append(foto, texto);

    const estaSalvo = salvos.includes(local.id);
    const salvar = document.createElement("button");
    salvar.type = "button";
    salvar.className = "cartao-salvar";
    salvar.setAttribute("aria-pressed", String(estaSalvo));
    salvar.setAttribute(
        "aria-label",
        estaSalvo ? `Remover ${local.nome} dos salvos` : `Salvar ${local.nome}`
    );
    salvar.innerHTML = estaSalvo
        ? '<i class="bi bi-bookmark-fill"></i>'
        : '<i class="bi bi-bookmark"></i>';
    salvar.addEventListener("click", () => alternarSalvo(local.id));

    cartao.append(corpo, salvar);
    return cartao;
}

function criarMarcador(local) {
    const marcador = L.circleMarker([local.latitude, local.longitude], {
        radius: 8,
        color: "#5a1a1e",
        weight: 2,
        fillColor: "#c0392b",
        fillOpacity: 1
    });
    marcador.bindTooltip(local.nome);
    marcador.on("click", () => selecionar(local));
    return marcador;
}

function mostrarLocais() {
    const termo = pesquisa.value.toLowerCase();
    const encontrados = locais.filter((local) => {
        const combinaBusca = `${local.nome} ${local.bairro} ${local.cidade}`
            .toLowerCase()
            .includes(termo);
        const combinaAba = abaAtual === "explorar" || salvos.includes(local.id);
        return combinaBusca && combinaAba;
    });

    lista.replaceChildren();
    camadaMarcadores.clearLayers();
    marcadores.clear();

    encontrados.forEach((local) => {
        lista.appendChild(criarCartao(local));
        const marcador = criarMarcador(local);
        marcadores.set(local.id, marcador);
        camadaMarcadores.addLayer(marcador);
    });

    if (encontrados.length) {
        mensagem.textContent = `${encontrados.length} local(is) encontrado(s).`;
    } else if (abaAtual === "salvos" && !pesquisa.value) {
        mensagem.textContent = "Você ainda não salvou nenhum local.";
    } else {
        mensagem.textContent = "Nenhum local encontrado.";
    }

    atualizarDestaque();
    atualizarControlesZoom();
}

function mudarAba(nome) {
    abaAtual = nome;
    abaSalvos.classList.toggle("ativa", nome === "salvos");
    abaExplorar.classList.toggle("ativa", nome === "explorar");
    abaSalvos.setAttribute("aria-pressed", String(nome === "salvos"));
    abaExplorar.setAttribute("aria-pressed", String(nome === "explorar"));
    mostrarLocais();
}

function atualizarControlesZoom() {
    btnZoomMais.disabled = mapa.getZoom() >= ZOOM_MAX;
    btnZoomMenos.disabled = mapa.getZoom() <= ZOOM_MIN;
}

function centralizarMapa() {
    if (marcadores.size) {
        const limites = L.featureGroup(Array.from(marcadores.values())).getBounds();
        mapa.fitBounds(limites.pad(0.2), { maxZoom: ZOOM_INICIAL });
    } else {
        mapa.setView(CENTRO_INICIAL, ZOOM_INICIAL);
    }
}

async function carregarLocais() {
    try {
        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os locais.");
        }

        const dados = await resposta.json();
        if (!Array.isArray(dados)) {
            throw new Error("Os dados de locais devem ser uma lista.");
        }

        const locaisValidos = dados
            .filter((local) => local && typeof local === "object"
                && Number.isFinite(Number(local.id))
                && Number.isFinite(Number(local.latitude))
                && Number.isFinite(Number(local.longitude))
                && Number(local.latitude) >= -90
                && Number(local.latitude) <= 90
                && Number(local.longitude) >= -180
                && Number(local.longitude) <= 180)
            .map((local) => ({
                ...local,
                id: Number(local.id),
                latitude: Number(local.latitude),
                longitude: Number(local.longitude)
            }));
        if (locaisValidos.length !== dados.length) {
            console.error("Um ou mais locais não têm coordenadas válidas e foram omitidos do mapa.");
        }
        locais = locaisValidos;
        if (!locais.length) {
            throw new Error("Nenhum local com coordenadas válidas foi encontrado.");
        }

        mostrarLocais();
        centralizarMapa();
    } catch (erro) {
        mensagem.textContent = "Erro ao carregar. Verifique se o JSONServer está ligado.";
        console.error(erro);
    }
}

pesquisa.addEventListener("input", () => {
    mostrarLocais();
});

abaSalvos.addEventListener("click", () => mudarAba("salvos"));
abaExplorar.addEventListener("click", () => mudarAba("explorar"));

btnZoomMais.addEventListener("click", () => mapa.zoomIn());
btnZoomMenos.addEventListener("click", () => mapa.zoomOut());
btnCentralizar.addEventListener("click", centralizarMapa);

btnAjuda.addEventListener("click", () => {
    ajuda.hidden = !ajuda.hidden;
    btnAjuda.setAttribute("aria-expanded", String(!ajuda.hidden));
});

mapa.on("zoomend", atualizarControlesZoom);
atualizarControlesZoom();
carregarLocais();

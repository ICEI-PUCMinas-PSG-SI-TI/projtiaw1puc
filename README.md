TRABALHO INTERDISCIPLINAR: APLICAÇÕES WEB FRONT END (TIAW) — ICEI PUC MINAS 
Documentação do Projeto — SIGNALS 
Plataforma de Acessibilidade e Inclusão de Pessoas Surdas em Eventos Culturais 
1. Introdução 
Projeto: SiGNALS — Plataforma de Acessibilidade e Inclusão em Eventos 
Código da Equipe: TI - G2 
Repositório GitHub: https://github.com/ICEI-PUCMinas-PSG-SI-TI/projtiaw1puc.git

Membros da equipe: 

Alícia Torres Parreira 

Giulia Hellen Varela Timiraos 

Isadora Caroline Abreu Ramos de Souza 

Thaís Vitória Maximiano Salomão 

Wendell de Freitas Assis Dutra 

A documentação completa do projeto está organizada nas seguintes etapas: 

1. Introdução 
2. Contexto do Projeto 
3. Processo de Product Discovery 
4. Processo de Product Design 
5. Metodologia 
6. Solução Implementada 
7. Referências Bibliográficas
   
 2. Contexto do Projeto
   
2.1 Problema 

Pessoas surdas ou com deficiência auditiva enfrentam barreiras significativas de comunicação e acesso à informação ao tentar participar de eventos culturais (como shows, teatros e exposições). Os principais problemas identificados no contexto atual são: 

Ausência de legendas em tempo real e escassez de intérpretes de Libras na maioria das produções culturais;

Dificuldade de comunicação e de acesso prévio às informações sobre recursos visuais e de acessibilidade disponíveis nos espaços; 

Desconforto e fadiga causados por aplicativos genéricos que exigem atenção dividida entre o palco e a tela, além de oferecerem traduções literais sem contexto ou expressão facial.

                          SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 1 de 21
2.2 Objetivo do Projeto 

Objetivo Geral: Desenvolver a aplicação web SiGNALS como uma plataforma centralizada de acessibilidade e inclusão, conectando participantes surdos, intérpretes de Libras e organizadores de eventos em um único ambiente digital. 

Objetivos Específicos: 

Centralizar a divulgação de eventos culturais acessíveis com filtros específicos (Intérprete de Libras, Legendas CART, Audiodescrição, categoria e intervalo de datas); 

Disponibilizar um mapa digital interativo dos espaços culturais (com foco inicial em Belo Horizonte) e notícias relevantes para a comunidade surda; 

Facilitar a conexão e a contratação de serviços de acessibilidade e intérpretes de Libras por parte de produtores culturais e empresas, além de oferecer suporte por meio de um FAQ interativo. 

2.3 Justificativa 

No Brasil, existem cerca de 2,3 milhões de pessoas surdas, mas a presença de intérpretes de Libras em eventos culturais ainda é exceção e a fiscalização sobre acessibilidade é reduzida, especialmente em eventos privados. Além disso, apenas 9,2% das pessoas com dificuldade auditiva entre 5 e 40 anos dominam Libras, o que reforça a necessidade de oferecer múltiplos recursos combinados (como legendas em tempo real, mapas visuais e intérpretes humanos). 

O projeto justifica-se pela urgência em reduzir a dependência de terceiros e garantir autonomia, segurança e pertencimento à comunidade surda no acesso à cultura e ao lazer. 

2.4 Público-Alvo 

A solução foi desenvolvida para atender e conectar os seguintes perfis de usuários: 

Pessoas surdas e com deficiência auditiva (oralizadas, sinalizantes e ensurdecidas): 
Buscam autonomia e praticidade para encontrar eventos culturais acessíveis, espaços adaptados e informações confiáveis em um só lugar; 

Organizadores de eventos e produtores culturais: 

Precisam adequar suas produções às normas de inclusão, encontrar fornecedores compatíveis sem burocracia e divulgar antecipadamente os recursos disponíveis ao público; 

Intérpretes de Libras e prestadores de serviços de acessibilidade: Buscam visibilidade, divulgação de seu trabalho e oportunidades de atuação no setor cultural. 

SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 2 de 21

3. Processo de Product Discovery 

3.1 Matriz CSD (Certezas, Suposições e Dúvidas) 

Certezas (O que já sabemos?) 

• Existem 2,3 milhões de surdos no Brasil e a presença de intérprete ainda é exceção. 
• Apps genéricos tiram o conforto por exigirem atenção dividida na tela, com tradução literal e sem expressão facial. 
• Traduções por IA atrasam mais do que um intérprete humano treinado. • Há pouco incentivo político e social ao aprendizado de Libras e falta de interesse comercial.

Suposições (O que achamos?) 

• Organizadores temem que um público pequeno não compense o gasto, embora também falte 
exigência legal. 
• A falta de incentivo no ensino desde cedo causa a escassez de intérpretes no mercado. 
• A fiscalização é fraca ou quase inexistente, sobretudo em eventos privados. 
• O ensino de Libras na educação básica formaria uma geração bilíngue mais inclusiva.

Dúvidas (O que ainda não 
sabemos?)

• Não há dados claros se a 
acessibilidade aumenta ou reduz a receita/público de um evento no Brasil. 
• Qual é a quantidade exata de intérpretes atuando 
especificamente na área cultural? • Não há dados sobre a taxa de evasão em cursos de Libras. 
• Nenhum estudo mede a fadiga de dividir a atenção entre o palco e um aplicativo durante um evento real.

3.2 Mapa de Stakeholders 

Pessoas Fundamentais (Diretamente impactadas): Pessoas com deficiência auditiva (parcial, profunda, congênita ou adquirida ao longo da vida). 

Pessoas Importantes (Operação e ecossistema): Organizadores de eventos, intérpretes de Libras, navegadores web e lojas de aplicativos (App Store e Play Store). 

Pessoas Influenciadoras: Órgãos públicos (como Secretarias de Cultura), influenciadores digitais surdos, associações e coletivos da comunidade surda. 

![MAPA DE STAKEHOLDERS](</img-readme/Captura de tela 2026-12-09 215355.png>)


                 SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 3 de 21

3.3 Pesquisa Exploratória (Desk Research) e Highlights de Pesquisa 

Para compreender as reais dificuldades enfrentadas por pessoas surdas e com deficiência auditiva na busca por espaços e eventos inclusivos, o grupo realizou uma pesquisa exploratória (Desk Research) baseada em relatos de usuários em comunidades online, análises de plataformas culturais e estudos sobre acessibilidade comunicacional no Brasil.

Principais Insights (Highlights) Obtidos:

Falta de informação prévia sobre acessibilidade: Um dos maiores obstáculos relatados pela comunidade surda é a ausência de indicação clara, antes de sair de casa, sobre quais estabelecimentos, serviços ou eventos contam com intérpretes de Libras, legendagem ou atendimento adaptado.

Dificuldade de comunicação no atendimento presencial: Muitos usuários relatam frustração ao chegar a locais públicos, hospitais ou comércios e não encontrar funcionários capacitados para comunicação básica em Libras ou alternativas visuais eficientes.

Isolamento cultural e social: Eventos culturais, palestras e atividades de lazer frequentemente deixam de incluir recursos de acessibilidade, reduzindo a participação da comunidade surda por falta de divulgação centralizada de iniciativas inclusivas.

Necessidade de uma plataforma centralizada e visual: A pesquisa evidenciou a demanda por uma ferramenta digital intuitiva, com suporte nativo em Libras (como o VLibras) e filtros objetivos por cidade, categoria e tipo de acessibilidade, facilitando a autonomia no planejamento de rotinas e lazer.


                                   SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 4 de 21
3.4 Personas 

Persona 1: Rafaela Castro (27 anos — Nutricionista) 

Hobbies e Personalidade: Caminhadas e corridas. Esforçada, gentil e decidida; sonha em competir nas Surdolimpíadas e viajar pelo mundo com total independência. 

Contexto e Uso de Tecnologia: Utiliza o aplicativo VLibras no celular em locais movimentados (shows, teatros, shoppings), mas sofre com o atraso na tradução e a perda da experiência ao vivo. Não possui condições financeiras para arcar com um aparelho auditivo. 

Objetivos na Plataforma: Obter informações rápidas e adaptabilidade em tempo real sem depender de terceiros ou sofrer infantilização. 

![PERSONA 1 RAFAELA](</img-readme/Captura de tela 2026-12-09 215458.png>)


SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 5 de 21

Persona 2: Pedro Alves (24 anos — Auxiliar Administrativo e Estudante) 

Hobbies e Personalidade: Academia e futebol. Calmo, observador e organizado; deseja conquistar estabilidade financeira, concluir a faculdade de Administração e ser referência para outras pessoas surdas. 

Contexto e Uso de Tecnologia: Usa celular (WhatsApp, Instagram, YouTube) e notebook para trabalho e estudos, recorrendo a legendas, aplicativos de tradução e intérpretes de Libras. 

Objetivos na Plataforma: Encontrar eventos culturais, ambientes de estudo e trabalho que ofereçam intérpretes de Libras, legendas e mapas de suporte, garantindo respeito à sua autonomia. 

![PERSONA 2 PEDRO ALVES](</img-readme/Captura de tela 2026-12-09 215534.png>)
                                           


 SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 6 de 21
 
Persona 3: Mariana Oliveira (32 anos — Produtora de Eventos) 

Hobbies e Personalidade: Música, fotografia e viagens. Comunicativa, organizada e atenta aos detalhes; sonha em ser reconhecida por produzir eventos inesquecíveis e acessíveis para todos. 

Contexto e Uso de Tecnologia: Utiliza celular, notebook, planilhas e redes sociais para gerenciar fornecedores e divulgar eventos. 

Objetivos na Plataforma: Encontrar intérpretes de Libras e serviços de acessibilidade confiáveis em um só lugar, sem burocracia, e divulgar antecipadamente os recursos inclusivos ao público. 

![PERSONA 3 MARIANA](</img-readme/Captura de tela 2026-12-09 215553.png>)


 SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 7 de 21

4. Processo de Product Design
   
4.1 Histórias de Usuários 

![HISTORIA DE USUARIOS](</img-readme/Captura de tela 2026-12-09 215610.png>)


                             SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 8 de 21
4.2 Proposta de Valor 

O SiGNALS atua como ponte entre a comunidade surda e os produtores culturais para tornar eventos mais acessíveis: 

Perfil do Cliente (Tarefas, Dores e Ganhos) 

Tarefas do Cliente: Buscar acessibilidade de forma rápida e confiável, localizar espaços e profissionais de Libras, participar de eventos culturais com autonomia e promover experiências inclusivas. 

Dores: Dificuldade para encontrar intérpretes disponíveis, falta de divulgação sobre recursos de acessibilidade, processos burocráticos de contratação e dependência excessiva de familiares ou terceiros.

Ganhos: Acesso facilitado a intérpretes qualificados, comunicação eficiente, maior autonomia, segurança e inclusão real.

Mapa de Valor da Solução

Produtos e Serviços: Plataforma web com agenda de eventos acessíveis, mapa cultural interativo, catálogo de serviços de acessibilidade, notícias e portal Trabalhe Conosco com FAQ. 

Aliviadores de Dores (Analgésicos): Filtros específicos por recurso (Libras, legendas CART, audiodescrição), informações visuais claras e contato direto sem burocracia. 

Criadores de Ganhos: Maior autonomia e pertencimento para o público surdo, além de visibilidade e facilidade de adequação para produtores culturais.


4.3 Requisitos do Projeto 

Requisitos Funcionais (RF): 

RF01 (Tela Inicial e Sobre Nós - AI): Apresentar informações gerais na tela inicial (carrosséis de eventos e notícias) e na página institucional Sobre Nós (missão, visão, valores e equipe); 

RF02 (Gestão de Eventos - AI): Exibir cards de eventos acessíveis com busca por nome, filtros combinados (acessibilidade, categoria e datas) e contador de resultados; 

RF03 (Mapas e Notícias - AI): Disponibilizar mapa interativo dos espaços culturais de Belo Horizonte com pins e cards sincronizados, além de seção de notícias sobre acessibilidade; 

RF04 (Serviços - CI): Apresentar e gerenciar a lista de serviços da plataforma (legendas online, contratação de intérpretes, tradutor de Libras e pesquisa de sinais); 

RF05 (Trabalhe Conosco / Dúvidas Frequentes - AI): Disponibilizar FAQ com pesquisa por palavra-chave, expansão de respostas ao clique e botão de contato com o RH; 

RF06 (Navegação Global): Disponibilizar cabeçalho com barra de pesquisa, menu de navegação, menu de ajuda e botão de retorno à página inicial em todas as páginas. 

                                 


                                     SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 9 de 21

Requisitos Não Funcionais (RNF): 

RNF01: A aplicação deve ser responsiva (adaptando-se a desktop e dispositivos móveis) e acessível, integrando recursos visuais claros e suporte ao widget VLibras; 

RNF02: A interface deve ser desenvolvida utilizando tecnologias web padrão (HTML5, CSS3 e JavaScript ES6+) com carregamento de dados estruturados em JSON. 

4.4 Projeto de Interface 

Fluxo do Usuário: 

![USERFLOW](</img-readme/Captura de tela 2026-12-09 215624.png>)


Wireframes: 

![WIREFRAME1](</img-readme/Captura de tela 2026-12-09 215824.png>)
                                         SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 10 de 21
                                         
![WIREFRAME2](</img-readme/Captura de tela 2026-12-09 215835.png>)

![WIREFRAME3](</img-readme/Captura de tela 2026-12-09 215846.png>)

                                            SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 11 de 21

     





         SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 12 de 21                         
![WIREFRAME4](</img-readme/Captura de tela 2026-12-09 215855.png>)

![WIREFRAME5](</img-readme/Captura de tela 2026-12-09 215904.png>)





                                      SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 13 de 21

![WIREFRAME6](</img-readme/Captura de tela 2026-12-09 215914.png>)
![WIREFRAME7](</img-readme/Captura de tela 2026-12-09 215923.png>)

 



                                        SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 14 de 21              

![WIREFRAME8](</img-readme/Captura de tela 2026-12-09 215933.png>)
![WIREFRAME9](</img-readme/Captura de tela 2026-12-09 215943.png>)

Protótipo Interativo: https://excalidraw.com/#room=fedf4c147387af4dc874,KOojbxlrjVdccQL8PbRCAA

5. Metodologia
   
5.1 Ferramentas

Categoria, Ferramenta e Finalidade:

Editor de Código: Visual Studio Code (VS Code)
Desenvolvimento do código-fonte HTML, CSS e JavaScript, com uso da extensão Live Server para visualização local;

Versionamento: Git e GitHub 
Controle de versão, trabalho paralelo por meio de branches individuais e hospedagem do repositório;

Ambiente / Runtime: Node.js e ES6 Snippets 
Suporte ao ambiente de desenvolvimento e padronização de código JavaScript moderno;

Design Thinking: Design Thinkers Academy / Canva
Elaboração da Matriz CSD, Mapa de Stakeholders, Personas e Proposta de Valor;

Prototipação: Excalidraw
Criação de wireframes e protótipo interativo das telas;

Comunicação e Gestão : WhatsApp
Alinhamento da equipe e controle de tarefas via quadro Kanban.



5.2 Organização da Equipe e Divisão de Papéis 

O grupo organizou-se utilizando práticas ágeis inspiradas no framework Scrum, dividindo o desenvolvimento em Sprints com requisitos classificados entre Cadastro de Informações (CI) e Apresentação de Informações (AI): 

Integrante - Artefato / Página - Responsabilidades na Implementação

Alícia Torres Parreira: Mapas e Notícias (AI) 
Mapa interativo dos espaços culturais de Belo Horizonte com pins e cards sincronizados, além da listagem de notícias.

Giulia Hellen Varela Timiraos: Serviços (CI) 
Catálogo e cadastro de serviços da plataforma (legendas online, intérpretes, tradutor de Libras e pesquisa de sinais).

Isadora Caroline Abreu Ramos de Souza: Página Inicial e Sobre Nós (AI)
Cabeçalho global, barra de pesquisa, carrosséis de destaques na página inicial e seção 
institucional Sobre Nós.

Thaís Maximiano: Gestão de Eventos (AI) 
Cards de eventos acessíveis com busca por nome, filtros combinados (acessibilidade, categoria e datas) e contador de resultados.

Wendell de Freitas Assis Dutra: Trabalhe Conosco / FAQ (AI)
FAQ interativo com pesquisa por palavra-chave, exibição de respostas ao clique e botão de contato com o RH.


                                   SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Page 15 de 21
5.3 Quadro de Controle de Tarefas (Kanban) 

![KANBAN](</img-readme/Captura de tela 2026-12-09 220000.png>)

                                         SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Page 16 de 21
6. Solução Implementada 

6.1 Funcionalidades 
Página Inicial e Sobre Nós (Isadora Abreu): Ponto de entrada da aplicação (paginainicial.html) com menu de navegação global, barra de pesquisa, carrosséis interativos para Eventos acontecendo agora e Notícias recentes, além da página Sobre Nós apresentando missão, visão, valores e stakeholders. Todas as páginas internas contam com botão de retorno à tela inicial. 

Agenda Inclusiva / Gestão de Eventos (Thaís Maximiano): Exibe os 12 eventos culturais acessíveis cadastrados em formato de cards com selos de acessibilidade, contador dinâmico de resultados e paginação. Permite buscar eventos pelo nome, marcar caixas de seleção de recursos (Intérprete Libras, Legendas (CART), Audiodescrição), filtrar por categoria e intervalo de datas ou limpar os filtros aplicados. 

Mapa Cultural Interativo e Notícias (Alícia Torres): Apresenta um mapa cartográfico interativo com marcadores (pins) e cards laterais de espaços culturais de Belo Horizonte, além de uma seção de notícias sobre acessibilidade. Ao clicar em um card de espaço cultural, o mapa centraliza automaticamente no ponto e destaca o marcador ativo. 

Catálogo de Serviços (Giulia Hellen): Apresenta as soluções oferecidas pela plataforma para tornar projetos culturais acessíveis: Legendas online, Contratação de intérpretes para eventos, Tradutor de Libras online e Pesquisa de sinais. 

Trabalhe Conosco e Dúvidas Frequentes — FAQ (Wendell de Freitas): Central de atendimento e oportunidades com lista interativa de perguntas frequentes, campo de busca por palavras-chave, expansão de respostas ao clique e botão de contato direto com o RH. Acessibilidade Transversal (VLibras): Widget flutuante integrado à interface para tradução automática de conteúdos textuais para a Língua Brasileira de Sinais. 

                                        SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Page 17 de 21
6.2 Estruturas de Dados 

1. Estrutura de Eventos (eventos): Armazena os eventos culturais cadastrados, incluindo data formatada (data), data padronizada para filtragem (dataISO), URL de imagem, descrição e array de recursos de acessibilidade (recursosAcessibilidade). 

{ 
"eventos": [ 
{ 
"id": 1, 
"titulo": "Conferência Acessibilidade na Tech", 
"categoria": "Tecnologia", 
"data": "15/Out", 
"dataISO": "2026-10-15", 
"horario": "19h", 
"local": "Online", 
"imagem": "https://images.unsplash.com/photo-1540575467063-178a50c2df87? auto=format&fit=crop&w=800&q=80", 
"descricao": "Conferência sobre acessibilidade, tecnologia e inclusão no ambiente digital.", 
"recursosAcessibilidade": [ 
"Intérprete Libras", 
"Legendas (CART)" 
] 
}, 
{ 
"id": 2, 
"titulo": "Workshop Libras para Iniciantes", 
"categoria": "Educação", 
"data": "22/Out", 
"dataISO": "2026-10-22", 
"horario": "14h", 
"local": "Centro Cultural", 
"imagem": "https://images.unsplash.com/photo-1524178232363-1fb2b075b655? auto=format&fit=crop&w=800&q=80", 
"descricao": "Atividade introdutória para conhecer expressões e fundamentos da Língua Brasileira de Sinais.", 
"recursosAcessibilidade": [ 
"Intérprete Libras" 
] 
} 
] 
} 

                             SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 18 de 21

2. Estrutura de Espaços Culturais (espacos_culturais): Armazena os locais exibidos nos cards e posicionados no mapa interativo por meio de coordenadas geográficas.
   
[ 
{ 
"id": 1, 
"nome": "Praça da Liberdade", 
"bairro": "Savassi", 
"cidade": "Belo Horizonte", 
"latitude": -19.9328, 
"longitude": -43.9378 
}, 
{ 
"id": 2,               "nome": "Palácio das Artes", 
"bairro": "Centro", 
"cidade": "Belo Horizonte", 
"latitude": -19.9248, 
"longitude": -43.9345 
} 

3. Estrutura de Notícias (noticias): Armazena as notícias exibidas na página inicial e na seção de notícias sobre inclusão e cultura.
    
{ 
"noticias": [ 
{ 
"id": "1", 
"titulo": "Acessibilidade em shows", 
"resumo": "Inclusão de pessoas surdas em eventos.", 
"categoria": "Acessibilidade" 
}, 
{ 
"id": "2", 
"titulo": "Libras em eventos culturais", 
"resumo": "Importância dos intérpretes de Libras.", 
"categoria": "Libras" 
} 
] 

4. Estrutura de Dúvidas Frequentes (faq): Armazena as perguntas, categorias e respostas exibidas na seção Trabalhe Conosco / FAQ.
   
{ 
"faq": [ 
{ 
"id": 1, 
"categoria": "Vagas", 
"pergunta": "Como me cadastrar para uma vaga?", 
"resposta": "Acesse a página Trabalhe Conosco, selecione a vaga desejada e clique em Candidatar-se." 
}, 
{                                 
"id": 2, 
"categoria": "Candidaturas",
 
"pergunta": "Como acompanhar minha candidatura?", 
"resposta": "Entre em sua conta e consulte o menu Minhas Candidaturas." 
} 
] 
}

SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 19 de 21                      

5. Estrutura da Página Inicial (paginainicial): Define os itens de navegação, carrosséis e seções estruturais da tela principal.
   
{ 
"paginainicial": [ 
{ 
"id": "3", 
"titulo": "Menu", 
"descricao": "Navegação do site", 
"imagem": "Logomarca do SIGNALS", 
"item1": "Dúvidas frequentes", 
"item2": "Sobre o SIGNALS", 
"item3": "Mapas de eventos", 
"item4": "Conta" 
} 
] 
} 

6.3 Módulos e APIs 

HTML5, CSS3 e JavaScript (ES6+): Estruturação semântica das páginas, estilização responsiva e lógica de manipulação do DOM (filtragem de eventos por nome, categoria, datas e recursos de acessibilidade, carrosséis, expansão de FAQ e carregamento dinâmico de dados JSON). VLibras (Governo Federal): Widget de acessibilidade integrado para tradução automática de conteúdos textuais da página para Libras. 
Biblioteca/API de Mapas Interativos (Google Maps API): Utilizada na página de Mapas para renderização do mapa base, marcadores (pins) e centralização por coordenadas (latitude e longitude). 

                                        SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 20 de 21

7. Referências Bibliográficas 
BRASIL. Lei nº 10.436, de 24 de abril de 2002. Dispõe sobre a Língua Brasileira de Sinais - Libras e dá outras providências. Brasília, DF, 2002. 
GOVERNO FEDERAL. VLibras — Suíte de ferramentas para tradução automática de conteúdos digitais para Libras. Disponível em: https://www.gov.br/governodigital/pt br/acessibilidade-e-usuario/vlibras. 

                                SiGNALS — Documentação do Projeto (TIAW - PUC Minas) Página 21 de 21

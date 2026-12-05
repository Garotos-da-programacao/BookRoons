//=================================================================================
//------------------- Carrossel de livros home --------------------------------<>
//==================================================================================

function homeBibliotecaRolarVitrine(idLista, direcao) {
  const lista = document.getElementById(idLista);
  if (!lista) return;

  const distanciaRolagem = 450;
  const maxScroll = lista.scrollWidth - lista.clientWidth;

  if (direcao === 1) {
    if (lista.scrollLeft >= maxScroll - 5) {
      lista.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      lista.scrollBy({ left: distanciaRolagem, behavior: 'smooth' });
    }
  } else {
    if (lista.scrollLeft <= 5) {
      lista.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      lista.scrollBy({ left: -distanciaRolagem, behavior: 'smooth' });
    }
  }
}

//-----------------------carrossel destaques---------------------------=
let indiceDestaqueAtual = 0;

function homeBibliotecaMudarDestaque(direcao) {
  const destaques = document.querySelectorAll('.home-biblioteca-livro-destaque');
  if (destaques.length === 0) return;

  destaques[indiceDestaqueAtual].classList.remove('ativo');
  indiceDestaqueAtual = (indiceDestaqueAtual + direcao + destaques.length) % destaques.length;
  destaques[indiceDestaqueAtual].classList.add('ativo');
}
//----------------------------------------------------------------------


//============================================================================
// carrossel de livros da página de perfil
//===========================================================================
  
    document.querySelectorAll('.carrossel-wrapper-perfil').forEach((wrapper) => {
      const trilha = wrapper.querySelector('.trilha-carrossel');
      const btnPrev = wrapper.querySelector('.seta-carrossel-perfil.esquerda');
      const btnNext = wrapper.querySelector('.seta-carrossel-perfil.direita');

      function obterPasso() {
        const primeiroCard = trilha.firstElementChild;
        if (!primeiroCard) return 300;
        const estilo = window.getComputedStyle(trilha);
        const gap = parseFloat(estilo.columnGap || estilo.gap) || 45;
        return primeiroCard.offsetWidth + gap;
      }

      function atualizarSetas() {
        const ultrapassouLimite = trilha.scrollWidth > trilha.clientWidth + 2;

        if (!ultrapassouLimite) {
          btnPrev.classList.add('seta-oculta');
          btnNext.classList.add('seta-oculta');
          return;
        }

        const noInicio = trilha.scrollLeft <= 2;
        const noFim = trilha.scrollLeft + trilha.clientWidth >= trilha.scrollWidth - 2;

        btnPrev.classList.toggle('seta-oculta', noInicio);
        btnNext.classList.toggle('seta-oculta', noFim);
      }

      btnNext.addEventListener('click', () => {
        trilha.scrollBy({ left: obterPasso(), behavior: 'smooth' });
      });

      btnPrev.addEventListener('click', () => {
        trilha.scrollBy({ left: -obterPasso(), behavior: 'smooth' });
      });

      trilha.addEventListener('scroll', atualizarSetas);
      window.addEventListener('resize', atualizarSetas);
      new ResizeObserver(atualizarSetas).observe(trilha);

      atualizarSetas();
    });
  //------------------------------------------------------------------------------------

//=============================================
/*---------------------------------------*/
/* POP-UPS DA TELA DE LIVROS -------------<>*/
/*---------------------------------------*/
//==============================================

const popUpConfirmacao = document.getElementById("pop-up-confirmacao");

if (popUpConfirmacao) {
  const tituloPopUp = document.getElementById("titulo-pop-up");
  const mensagemPopUp = document.getElementById("mensagem-pop-up");
  const botaoConfirmar = document.getElementById("confirmar-pop-up");
  const botaoCancelar = document.getElementById("cancelar-pop-up");
  const fecharConfirmacao = document.getElementById("fechar-confirmacao");

  let acaoConfirmada = null;

  function abrirConfirmacao(titulo, mensagem, acao) {
    tituloPopUp.textContent = titulo;
    mensagemPopUp.textContent = mensagem;
    botaoCancelar.hidden = false;
    botaoConfirmar.textContent = "Confirmar";
    acaoConfirmada = acao;
    popUpConfirmacao.hidden = false;
  }

  function fecharPopUpConfirmacao() {
    popUpConfirmacao.hidden = true;
    acaoConfirmada = null;
  }

  function mostrarMensagem(titulo, mensagem) {
    tituloPopUp.textContent = titulo;
    mensagemPopUp.textContent = mensagem;
    botaoCancelar.hidden = true;
    botaoConfirmar.textContent = "Fechar";
    acaoConfirmada = null;
    popUpConfirmacao.hidden = false;
  }

  botaoConfirmar.addEventListener("click", function () {
    if (acaoConfirmada !== null) {
      const acao = acaoConfirmada;
      fecharPopUpConfirmacao();
      acao();
    } else {
      fecharPopUpConfirmacao();
    }
  });

  botaoCancelar.addEventListener("click", fecharPopUpConfirmacao);
  fecharConfirmacao.addEventListener("click", fecharPopUpConfirmacao);

  popUpConfirmacao.addEventListener("click", function (evento) {
    if (evento.target === popUpConfirmacao) {
      fecharPopUpConfirmacao();
    }
  });

  // 1. POP-UP DE RENOVAR LIVRO
  const botaoRenovar = document.getElementById("botao-renovar");
  if (botaoRenovar) {
    botaoRenovar.addEventListener("click", function () {
      abrirConfirmacao(
        "Renovar livro",
        "Deseja realmente solicitar a renovação do empréstimo deste livro?",
        function () {
          mostrarMensagem(
            "Solicitação realizada!",
            "Sua solicitação de renovação foi registrada como demonstração."
          );
        }
      );
    });
  }

  // 2. POP-UP DE RESERVAR LIVRO
  const botaoReservar = document.getElementById("botao-reservar");
  if (botaoReservar) {
    botaoReservar.addEventListener("click", function () {
      abrirConfirmacao(
        "Reservar livro",
        "Deseja realmente solicitar a reserva deste livro?",
        function () {
          mostrarMensagem(
            "Reserva solicitada!",
            "Sua solicitação de reserva foi registrada como demonstração."
          );
        }
      );
    });
  }

  // 3. POP-UP DE EXCLUIR LIVRO
  const botaoExcluir = document.getElementById("botao-excluir");
  if (botaoExcluir) {
    botaoExcluir.addEventListener("click", function () {
      abrirConfirmacao(
        "Excluir livro",
        "Tem certeza de que deseja excluir este livro?",
        function () {
          mostrarMensagem(
            "Confirmação recebida",
            "A exclusão foi simulada. O livro não foi removido permanentemente."
          );
        }
      );
    });
  }

  // 4. POP-UP DE EDITAR LIVRO
  const popUpEdicao = document.getElementById("pop-up-edicao");
  const botaoEditar = document.getElementById("botao-editar");
  const fecharEdicao = document.getElementById("fechar-edicao");
  const cancelarEdicao = document.getElementById("cancelar-edicao");
  const formEdicao = document.getElementById("form-edicao");

  const campoTitulo = document.getElementById("editar-titulo");
  const campoAutor = document.getElementById("editar-autor");
  const campoCategorias = document.getElementById("editar-categorias");
  const campoDescricao = document.getElementById("editar-descricao");
  const campoDisponibilidade = document.getElementById("editar-disponibilidade");

  const listaCategorias = [
    "Romance",
    "Paródia",
    "Aventura",
    "Fantasia",
    "Drama",
    "Ficção científica",
    "História",
    "Suspense",
    "Mistério",
    "Biografia"
  ];

  if (campoCategorias) {
    listaCategorias.forEach(function (categoria) {
      const opcao = document.createElement("option");
      opcao.value = categoria;
      opcao.textContent = categoria;
      campoCategorias.appendChild(opcao);
    });
  }

  const botaoAdicionarCategoria = document.getElementById("adicionar-categoria");
  const areaCategoriasSelecionadas = document.getElementById("categorias-selecionadas");
  let categoriasEscolhidas = [];

  function atualizarCategoriasSelecionadas() {
    areaCategoriasSelecionadas.replaceChildren();
    categoriasEscolhidas.forEach(function (categoria) {
      const etiqueta = document.createElement("span");
      etiqueta.classList.add("categoria-selecionada");
      etiqueta.textContent = categoria;

      const botaoRemover = document.createElement("button");
      botaoRemover.type = "button";
      botaoRemover.classList.add("remover-categoria");
      botaoRemover.textContent = "×";
      botaoRemover.title = "Remover categoria";

      botaoRemover.addEventListener("click", function () {
        categoriasEscolhidas = categoriasEscolhidas.filter(function (item) {
          return item !== categoria;
        });
        atualizarCategoriasSelecionadas();
      });

      etiqueta.appendChild(botaoRemover);
      areaCategoriasSelecionadas.appendChild(etiqueta);
    });
  }

  if (botaoAdicionarCategoria) {
    botaoAdicionarCategoria.addEventListener("click", function () {
      const categoria = campoCategorias.value;
      if (categoria === "" || categoriasEscolhidas.includes(categoria)) return;
      categoriasEscolhidas.push(categoria);
      atualizarCategoriasSelecionadas();
      campoCategorias.value = "";
    });
  }

  if (botaoEditar) {
    botaoEditar.addEventListener("click", function () {
      campoTitulo.value = document.getElementById("titulo-livro").textContent.trim();
      campoAutor.value = document.getElementById("autor-livro").textContent.trim();
      campoDescricao.value = document.querySelector(".descricao p").textContent.trim();
      campoDisponibilidade.value = document.getElementById("disponibilidade-livro").textContent.trim();

      const categorias = document.querySelectorAll("#categorias-livro span");
      categoriasEscolhidas = Array.from(categorias).map(function (categoria) {
        return categoria.textContent.trim();
      });

      atualizarCategoriasSelecionadas();
      popUpEdicao.hidden = false;
    });
  }

  function fecharPopUpEdicao() {
    popUpEdicao.hidden = true;
  }

  if (fecharEdicao) fecharEdicao.addEventListener("click", fecharPopUpEdicao);
  if (cancelarEdicao) cancelarEdicao.addEventListener("click", fecharPopUpEdicao);

  if (popUpEdicao) {
    popUpEdicao.addEventListener("click", function (evento) {
      if (evento.target === popUpEdicao) {
        fecharPopUpEdicao();
      }
    });
  }

  if (formEdicao) {
    formEdicao.addEventListener("submit", function (evento) {
      evento.preventDefault();

      const novoTitulo = campoTitulo.value.trim();
      const novoAutor = campoAutor.value.trim();
      const novaDescricao = campoDescricao.value.trim();
      const novaDisponibilidade = campoDisponibilidade.value;

      if (categoriasEscolhidas.length === 0) {
        mostrarMensagem(
          "Atenção",
          "Selecione pelo menos uma categoria para o livro."
        );
        return;
      }

      document.getElementById("titulo-livro").textContent = novoTitulo;
      document.getElementById("autor-livro").textContent = novoAutor;
      document.getElementById("disponibilidade-livro").textContent = novaDisponibilidade;
      document.querySelector(".descricao p").textContent = novaDescricao;

      const areaCategorias = document.getElementById("categorias-livro");
      areaCategorias.replaceChildren();

      categoriasEscolhidas.forEach(function (categoria) {
        const novaCategoria = document.createElement("span");
        novaCategoria.textContent = categoria;
        areaCategorias.appendChild(novaCategoria);
      });

      fecharPopUpEdicao();

      mostrarMensagem(
        "Alterações realizadas!",
        "As informações do livro foram atualizadas na página."
      );
    });
  }

  // 5. POP-UP DE COMENTÁRIOS
  const campoComentario = document.getElementById("campo-comentario");
  const botaoComentar = document.getElementById("botao-comentar");
  const areaComentarios = document.querySelector(".area-comentarios");

  if (botaoComentar) {
    botaoComentar.addEventListener("click", function () {
      const textoComentario = campoComentario.value.trim();

      if (textoComentario === "") {
        mostrarMensagem(
          "Comentário vazio",
          "Escreva alguma coisa antes de publicar seu comentário."
        );
        return;
      }

      const novoComentario = document.createElement("div");
      novoComentario.classList.add("comentario");

      const usuario = document.createElement("div");
      usuario.classList.add("usuario");

      const avatar = document.createElement("span");
      avatar.classList.add("avatar");
      avatar.textContent = "V";

      const nome = document.createElement("strong");
      nome.textContent = "Você";

      usuario.appendChild(avatar);
      usuario.appendChild(nome);

      const texto = document.createElement("p");
      texto.textContent = textoComentario;

      const acoes = document.createElement("div");
      acoes.classList.add("acoes-comentario");

      const curtir = document.createElement("button");
      curtir.classList.add("curtir");
      curtir.type = "button";
      curtir.innerHTML = '👍 <span>0</span>';

      const naoCurtir = document.createElement("button");
      naoCurtir.classList.add("nao-curtir");
      naoCurtir.type = "button";
      naoCurtir.innerHTML = '👎 <span>0</span>';

      acoes.appendChild(curtir);
      acoes.appendChild(naoCurtir);

      novoComentario.appendChild(usuario);
      novoComentario.appendChild(texto);
      novoComentario.appendChild(acoes);

      areaComentarios.appendChild(novoComentario);
      campoComentario.value = "";

      mostrarMensagem(
        "Comentário publicado!",
        "Sua avaliação foi adicionada à lista de comentários."
      );
    });
  }

  if (areaComentarios) {
    areaComentarios.addEventListener("click", function (evento) {
      const botao = evento.target.closest(".curtir, .nao-curtir");
      if (botao === null) return;

      const comentario = botao.closest(".comentario");
      const botaoCurtir = comentario.querySelector(".curtir");
      const botaoNaoCurtir = comentario.querySelector(".nao-curtir");
      const contadorCurtir = botaoCurtir.querySelector("span");
      const contadorNaoCurtir = botaoNaoCurtir.querySelector("span");

      let voto = comentario.dataset.voto || "";

      if (botao === botaoCurtir) {
        if (voto === "curtir") {
          contadorCurtir.textContent = Number(contadorCurtir.textContent) - 1;
          voto = "";
        } else {
          if (voto === "nao-curtir") {
            contadorNaoCurtir.textContent = Number(contadorNaoCurtir.textContent) - 1;
          }
          contadorCurtir.textContent = Number(contadorCurtir.textContent) + 1;
          voto = "curtir";
        }
      } else {
        if (voto === "nao-curtir") {
          contadorNaoCurtir.textContent = Number(contadorNaoCurtir.textContent) - 1;
          voto = "";
        } else {
          if (voto === "curtir") {
            contadorCurtir.textContent = Number(contadorCurtir.textContent) - 1;
          }
          contadorNaoCurtir.textContent = Number(contadorNaoCurtir.textContent) + 1;
          voto = "nao-curtir";
        }
      }

      comentario.dataset.voto = voto;
      botaoCurtir.classList.toggle("ativo", voto === "curtir");
      botaoNaoCurtir.classList.toggle("ativo", voto === "nao-curtir");
    });
  }
}


//=================================================================================
//------------------- Menu, Notificações, Perfil e Pesquisa ----------------------<>
//=================================================================================

// 1. ESTILO SIMPLES DAS 3 ABAS FLUTUANTES E COMPONENTES DINÂMICOS
const estiloAbas = document.createElement("style");
estiloAbas.innerHTML = `
  .aba-flutuante {
    position: fixed;
    background: #fff;
    border: 1px solid #888;
    border-radius: 12px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.25);
    z-index: 9999;
    display: none;
    padding: 16px;
    font-family: Arial, sans-serif;
  }
  .aba-flutuante.mostrar { display: block; }

  #aba-menu { top: 135px; left: 25px; width: 230px; }
  #aba-notif { top: 105px; right: 95px; width: 300px; }
  #aba-perfil { top: 105px; right: 30px; width: 210px; }

  .aba-titulo-verde { color: #2e7d32; font-size: 20px; font-weight: bold; text-align: center; border-bottom: 1px solid #888; padding-bottom: 8px; margin-bottom: 12px; }
  .aba-titulo-preto { color: #111; font-size: 20px; font-weight: bold; text-align: center; border-bottom: 1px solid #888; padding-bottom: 8px; margin-bottom: 12px; }

  .aba-lista { display: flex; flex-direction: column; gap: 12px; }
  .aba-lista a { text-decoration: none; color: #111; font-size: 16px; font-weight: bold; }
  .aba-lista a:hover { color: #2e7d32; }

  .notif-item { background: #dcdcdc; border-radius: 12px; padding: 10px; display: flex; align-items: center; gap: 10px; margin-bottom: 10px; font-size: 13px; font-weight: bold; }
  .notif-item img { width: 42px; height: 42px; border-radius: 6px; object-fit: cover; }

  /* MINI CAIXA DE GÊNEROS (CADASTRO DE LIVRO) */
  .caixa-generos-br {
    position: absolute;
    background: #fff;
    border: 1px solid #666;
    border-radius: 12px;
    box-shadow: 0 6px 16px rgba(0,0,0,0.2);
    padding: 12px 16px;
    z-index: 9999;
    display: none;
    grid-template-columns: 1fr 1fr;
    gap: 8px 18px;
    font-family: Arial, sans-serif;
    font-size: 15px;
  }
  .caixa-generos-br.mostrar { display: grid; }
  .caixa-generos-br label { display: flex; align-items: center; gap: 6px; cursor: pointer; }
  .tag-genero-selecionado {
    display: inline-block;
    background: #dcebdc;
    color: #2d4f28;
    border: 1px solid #74a86b;
    border-radius: 15px;
    padding: 4px 12px;
    font-size: 14px;
    font-weight: bold;
    margin: 4px 6px 0 0;
  }

  /* POP-UP DE CONFIRMAÇÃO NA HOME */
  .popup-sucesso-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
  }
  .popup-sucesso-box {
    background: #fff;
    border: 2px solid #4e7446;
    border-radius: 14px;
    padding: 26px 32px;
    text-align: center;
    max-width: 380px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.3);
    font-family: Arial, sans-serif;
  }
  .popup-sucesso-box h3 { color: #2e7d32; font-size: 22px; margin-bottom: 10px; }
  .popup-sucesso-box p { color: #222; font-size: 16px; margin-bottom: 20px; }
  .popup-sucesso-box button {
    background: #74a86b;
    color: #111;
    border: 1px solid #3f5e39;
    border-radius: 10px;
    padding: 9px 28px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
  }

  /* POP-UP RENOVAR LIVRO (TELA DE PERFIL) */
  .popup-renovar-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.45);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 10000;
  }
  .popup-renovar-overlay.mostrar { display: flex; }
  .popup-renovar-box {
    background: #fff;
    border-radius: 14px;
    padding: 24px 30px;
    width: 440px;
    max-width: 92vw;
    box-shadow: 0 6px 20px rgba(0,0,0,0.28);
    font-family: Arial, sans-serif;
    text-align: center;
  }
  .popup-renovar-titulo {
    font-size: 26px;
    font-weight: normal;
    color: #111;
    border-bottom: 1.5px solid #999;
    padding-bottom: 8px;
    margin: 0 auto 10px auto;
    width: 75%;
  }
  .popup-renovar-subtitulo {
    font-size: 15px;
    color: #222;
    margin-bottom: 22px;
  }
  .popup-renovar-opcoes {
    display: flex;
    justify-content: center;
    gap: 28px;
    margin-bottom: 22px;
    font-size: 17px;
    color: #111;
  }
  .popup-renovar-opcoes label {
    display: flex;
    align-items: center;
    gap: 7px;
    cursor: pointer;
  }
  .popup-renovar-opcoes input[type="radio"] {
    width: 17px;
    height: 17px;
    accent-color: #74a86b;
    cursor: pointer;
  }
  .popup-renovar-linha-data {
    border-top: 1.5px solid #aaa;
    padding-top: 16px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    font-size: 15px;
    color: #111;
  }
  .visor-data-renovar {
    background: #d8d8d8;
    border-radius: 12px;
    padding: 6px 22px;
    font-size: 15px;
    font-weight: bold;
    color: #444;
    box-shadow: 0 2px 4px rgba(0,0,0,0.15);
    min-width: 115px;
    display: inline-block;
  }
  .btn-concluir-renovacao {
    background: #74a86b;
    color: #111;
    border: none;
    border-radius: 12px;
    padding: 9px 24px;
    font-size: 16px;
    cursor: pointer;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  }
  .btn-concluir-renovacao:hover {
    background: #63945b;
  }
  .btn-renovar-bloqueado {
    opacity: 0.55;
    cursor: not-allowed !important;
  }

  /* CURSOR NOS LIVROS DA HOME E DO ACERVO */
  .home-biblioteca-card,
  .home-biblioteca-livro-destaque,
  .card-livro-acervo {
    cursor: pointer;
  }
`;
document.head.appendChild(estiloAbas);

// 2. CRIAR AS 3 ABAS NA TELA
const naPastaReserva = window.location.pathname.includes("/Reserva/");
const pastaBib = naPastaReserva ? "../bibliotecas/" : "";
const pastaRes = naPastaReserva ? "" : "../Reserva/";

const divMenu = document.createElement("div");
divMenu.id = "aba-menu";
divMenu.className = "aba-flutuante";
divMenu.innerHTML = `
  <div class="aba-titulo-verde">Menu <span id="fechar-menu" style="float:right; cursor:pointer; color:#111;">&#8592;</span></div>
  <div class="aba-lista">
    <a href="${pastaBib}index.html">Inicio</a>
    <a href="${pastaBib}pesquisa-acervo.html">Acervo</a>
    <a href="${pastaBib}cadastro-livro.html">Cadastrar livro</a>
    <a href="${pastaRes}home.html">Ir para agendamentos</a>
  </div>
`;

const divNotif = document.createElement("div");
divNotif.id = "aba-notif";
divNotif.className = "aba-flutuante";
divNotif.innerHTML = `
  <div class="aba-titulo-preto">Notificações</div>
  <div class="notif-item">
    <img src="../imagens/user_icon.webp" style="border-radius:50%; background:#000;">
    <span><b style="color:#2e7d32;">Pessoa1</b> curtiu seu comentário.</span>
  </div>
  <div class="notif-item">
    <img src="https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg">
    <span><b style="color:#2e7d32;">Quarta Capa</b> já esta disponível para locação</span>
  </div>
`;

const divPerfil = document.createElement("div");
divPerfil.id = "aba-perfil";
divPerfil.className = "aba-flutuante";
divPerfil.innerHTML = `
  <div class="aba-titulo-verde">Conta</div>
  <div class="aba-lista">
    <a href="${pastaBib}login.html">&#10140; Sair da Conta</a>
    <a href="${pastaBib}login.html">&#8635; Trocar Conta</a>
    <a href="${pastaBib}perfil.html">&#128100; Conta</a>
  </div>
`;

document.body.appendChild(divMenu);
document.body.appendChild(divNotif);
document.body.appendChild(divPerfil);

// 3. FUNÇÃO SIMPLES PARA ABRIR E FECHAR (POSICIONA EM CIMA DO BOTÃO CLICADO)
function abrirAba(aba, evento, botaoClicado) {
  evento.preventDefault();
  const estavaAberta = aba.classList.contains("mostrar");
  divMenu.classList.remove("mostrar");
  divNotif.classList.remove("mostrar");
  divPerfil.classList.remove("mostrar");

  if (!estavaAberta) {
    aba.classList.add("mostrar");

    if (botaoClicado) {
      const pos = botaoClicado.getBoundingClientRect();
      aba.style.top = pos.top + "px";

      if (pos.left > window.innerWidth / 2) {
        aba.style.left = "auto";
        aba.style.right = (window.innerWidth - pos.right) + "px";
      } else {
        aba.style.right = "auto";
        aba.style.left = pos.left + "px";
      }
    }
  }
}

document.addEventListener("click", function (e) {
  const btnMenuClicado = e.target.closest(".home-biblioteca-botao-menu, .btn-menu-cadastro-livro, .btn-menu-biblioteca, .btn-menu-suporte, .btn-menu-suporte-salas, .btn-menu-perfil, .btn-menu-agendamentos, .btn-menu-header-grade-agendamentos, .btn-menu-detalhe-agendamentos, .menu-lateral, .home-reservas-icone-menu");

  if (e.target.id === "fechar-menu") {
    divMenu.classList.remove("mostrar");
  } else if (btnMenuClicado) {
    abrirAba(divMenu, e, btnMenuClicado);
  } else if (e.target.closest('img[alt="Notificações"], button[title="Notificações"], .btn-notificacao')) {
    abrirAba(divNotif, e);
  } else if (e.target.closest('img[alt="Perfil"], .btn-perfil-cadastro-livro, .btn-perfil-biblioteca, .btn-perfil-suporte, .btn-perfil-suporte-salas, .btn-perfil-agendamentos, .btn-perfil-grade-agendamentos, .btn-perfil-detalhe-agendamentos, .home-reservas-icone-perfil')) {
    abrirAba(divPerfil, e);
  } else if (!e.target.closest(".aba-flutuante")) {
    divMenu.classList.remove("mostrar");
    divNotif.classList.remove("mostrar");
    divPerfil.classList.remove("mostrar");
  }
});

// 4. PESQUISA -> REDIRECIONA PARA pesquisa-acervo.html AO APERTAR ENTER
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type === "text") {
    if (e.target.classList.contains("input-busca-biblioteca")) return;
    e.preventDefault();
    const texto = e.target.value.trim();
    window.location.href = pastaBib + "pesquisa-acervo.html?busca=" + encodeURIComponent(texto);
  }
});


//=================================================================================
//------------------- Cadastro de Livro (Capa, + Gênero e Concluir) -------------<>
//=================================================================================

let imagemCapaCadastrada = "";
const caixaCapa = document.querySelector(".capa-upload-cadastro-livro");

if (caixaCapa) {
  let inputArquivo = caixaCapa.querySelector(".input-arquivo-cadastro-livro") || document.querySelector(".input-arquivo-cadastro-livro");

  if (!inputArquivo) {
    inputArquivo = document.createElement("input");
    inputArquivo.type = "file";
    inputArquivo.accept = "image/*";
    inputArquivo.style.display = "none";
    caixaCapa.appendChild(inputArquivo);
  }

  const conteudoOriginalCapa = caixaCapa.innerHTML;

  caixaCapa.addEventListener("click", function (e) {
    if (caixaCapa.tagName !== "LABEL" && e.target !== inputArquivo) {
      inputArquivo.click();
    }
  });

  inputArquivo.addEventListener("change", function () {
    const arquivo = inputArquivo.files[0];
    if (!arquivo) return;

    const leitor = new FileReader();
    leitor.onload = function (evento) {
      imagemCapaCadastrada = evento.target.result;
      caixaCapa.style.overflow = "hidden";
      caixaCapa.innerHTML = `<img src="${evento.target.result}" alt="Capa do livro" style="width:100%; height:100%; object-fit:cover; display:block;">`;
      caixaCapa.appendChild(inputArquivo);
    };
    leitor.readAsDataURL(arquivo);
  });

  const btnLimparCapa = document.querySelector(".btn-limpar-cadastro-livro");
  if (btnLimparCapa) {
    btnLimparCapa.addEventListener("click", function () {
      inputArquivo.value = "";
      imagemCapaCadastrada = "";
      caixaCapa.innerHTML = conteudoOriginalCapa;
      const inputReanexado = caixaCapa.querySelector("input[type='file']");
      if (!inputReanexado) caixaCapa.appendChild(inputArquivo);
    });
  }
}

// BOTÃO + GÊNERO
const btnGenero = document.querySelector(".btn-genero-cadastro-livro");
const formCadastroLivro = document.querySelector(".form-cadastro-livro");
let generosSelecionadosCadastro = [];

if (btnGenero) {
  const generosDisponiveis = ["Aventura", "Romance", "Ficção", "Suspense", "Fantasia", "Drama", "Terror", "Biografia"];

  const areaTags = document.createElement("div");
  btnGenero.insertAdjacentElement("afterend", areaTags);

  const caixaGeneros = document.createElement("div");
  caixaGeneros.className = "caixa-generos-br";
  generosDisponiveis.forEach(function (genero) {
    const label = document.createElement("label");
    label.innerHTML = `<input type="checkbox" value="${genero}"> ${genero}`;
    caixaGeneros.appendChild(label);
  });
  document.body.appendChild(caixaGeneros);

  btnGenero.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    const pos = btnGenero.getBoundingClientRect();
    caixaGeneros.style.top = (pos.bottom + window.scrollY + 6) + "px";
    caixaGeneros.style.left = (pos.left + window.scrollX) + "px";
    caixaGeneros.classList.toggle("mostrar");
  });

  caixaGeneros.addEventListener("change", function () {
    areaTags.innerHTML = "";
    const marcados = caixaGeneros.querySelectorAll("input:checked");
    generosSelecionadosCadastro = Array.from(marcados).map(cb => cb.value);

    marcados.forEach(function (cb) {
      const tag = document.createElement("span");
      tag.className = "tag-genero-selecionado";
      tag.textContent = cb.value;
      areaTags.appendChild(tag);
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".caixa-generos-br") && !e.target.closest(".btn-genero-cadastro-livro")) {
      caixaGeneros.classList.remove("mostrar");
    }
  });

  const btnLimpar = document.querySelector(".btn-limpar-cadastro-livro");
  if (btnLimpar) {
    btnLimpar.addEventListener("click", function () {
      caixaGeneros.querySelectorAll("input").forEach(cb => cb.checked = false);
      generosSelecionadosCadastro = [];
      areaTags.innerHTML = "";
    });
  }
}

// Ao clicar em "Concluir" (submit do formulário), salva o livro e redireciona para index.html
if (formCadastroLivro) {
  formCadastroLivro.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputsTexto = formCadastroLivro.querySelectorAll("input[type='text']");
    const textareaDesc = formCadastroLivro.querySelector("textarea");

    const novoLivro = {
      titulo: inputsTexto[0] ? inputsTexto[0].value.trim() || "Novo Livro" : "Novo Livro",
      autor: inputsTexto[1] ? inputsTexto[1].value.trim() || "Autor Desconhecido" : "Autor Desconhecido",
      categorias: generosSelecionadosCadastro.length > 0 ? generosSelecionadosCadastro : ["Geral"],
      descricao: textareaDesc ? textareaDesc.value.trim() || "Sem descrição informada." : "Sem descrição informada.",
      capa: imagemCapaCadastrada || "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg",
      disponiveis: "10",
      nota: "4.5"
    };

    const livrosSalvos = JSON.parse(localStorage.getItem("bookrooms_livros_custom") || "{}");
    livrosSalvos[novoLivro.titulo.toLowerCase()] = novoLivro;
    localStorage.setItem("bookrooms_livros_custom", JSON.stringify(livrosSalvos));
    localStorage.setItem("bookrooms_livro_selecionado", JSON.stringify(novoLivro));

    window.location.href = "index.html?cadastro=sucesso";
  });
}

// Exibe o pop-up de confirmação na index.html após cadastrar o livro
if (new URLSearchParams(window.location.search).get("cadastro") === "sucesso") {
  const overlay = document.createElement("div");
  overlay.className = "popup-sucesso-overlay";
  overlay.innerHTML = `
    <div class="popup-sucesso-box">
      <h3>Livro cadastrado!</h3>
      <p>O livro foi cadastrado com sucesso no acervo do BookRooms.</p>
      <button type="button" id="fechar-popup-cadastro">OK</button>
    </div>
  `;
  document.body.appendChild(overlay);

  document.getElementById("fechar-popup-cadastro").addEventListener("click", function () {
    overlay.remove();
    window.history.replaceState({}, "", "index.html");
  });
}


//=================================================================================
//------------------- Pop-up Renovar Livro (Página de Perfil) --------------------<>
//=================================================================================

const modalRenovar = document.createElement("div");
modalRenovar.className = "popup-renovar-overlay";
modalRenovar.innerHTML = `
  <div class="popup-renovar-box">
    <h2 class="popup-renovar-titulo">Renovar livro</h2>
    <p class="popup-renovar-subtitulo">Tempo em posse</p>

    <div class="popup-renovar-opcoes">
      <label><input type="radio" name="dias-renovacao" value="7"> 7 dias</label>
      <label><input type="radio" name="dias-renovacao" value="14"> 14 dias</label>
      <label><input type="radio" name="dias-renovacao" value="24"> 24 dias</label>
    </div>

    <div class="popup-renovar-linha-data">
      <span>Data de devolução</span>
      <span id="visor-data-renovar" class="visor-data-renovar">/ &nbsp;&nbsp;&nbsp; /</span>
    </div>

    <button type="button" class="btn-concluir-renovacao" id="btn-concluir-renovacao">Concluir renovação</button>
  </div>
`;
document.body.appendChild(modalRenovar);

let cardLivroAtual = null;
let novaDataFormatada = "";

function livroPodeRenovar(card) {
  if (!card) return true;
  const textoCard = card.textContent;
  const matchData = textoCard.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (!matchData) return true;

  const dia = Number(matchData[1]);
  const mes = Number(matchData[2]) - 1;
  const ano = Number(matchData[3]);

  const dataDevolucao = new Date(ano, mes, dia);
  dataDevolucao.setHours(0, 0, 0, 0);

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  return hoje >= dataDevolucao;
}

function atualizarBotoesRenovar() {
  document.querySelectorAll("button, a").forEach(function (botao) {
    if (botao.id === "botao-renovar") return;
    const ehBotaoRenovar =
      botao.classList.contains("btn-renovar-perfil") ||
      botao.textContent.trim().toLowerCase() === "renovar";

    if (ehBotaoRenovar) {
      const card = botao.closest(".card-pendente-perfil") || botao.parentElement;
      if (!livroPodeRenovar(card)) {
        botao.classList.add("btn-renovar-bloqueado");
      } else {
        botao.classList.remove("btn-renovar-bloqueado");
      }
    }
  });
}
atualizarBotoesRenovar();

document.addEventListener("click", function (e) {
  const botao = e.target.closest("button, a");
  if (!botao || botao.id === "botao-renovar") return;

  const ehBotaoRenovar =
    botao.classList.contains("btn-renovar-perfil") ||
    botao.textContent.trim().toLowerCase() === "renovar";

  if (!ehBotaoRenovar) return;

  e.preventDefault();
  cardLivroAtual = botao.closest(".card-pendente-perfil") || botao.parentElement;

  if (!livroPodeRenovar(cardLivroAtual)) return;

  novaDataFormatada = "";

  modalRenovar.querySelectorAll('input[name="dias-renovacao"]').forEach(r => r.checked = false);
  document.getElementById("visor-data-renovar").innerHTML = "/ &nbsp;&nbsp;&nbsp; /";

  modalRenovar.classList.add("mostrar");
});

modalRenovar.addEventListener("change", function (e) {
  if (e.target.name === "dias-renovacao") {
    const dias = Number(e.target.value);
    const dataCalculada = new Date();
    dataCalculada.setDate(dataCalculada.getDate() + dias);

    const dia = String(dataCalculada.getDate()).padStart(2, "0");
    const mes = String(dataCalculada.getMonth() + 1).padStart(2, "0");
    const ano = dataCalculada.getFullYear();

    novaDataFormatada = `${dia}/${mes}/${ano}`;
    document.getElementById("visor-data-renovar").textContent = novaDataFormatada;
  }
});

modalRenovar.addEventListener("click", function (e) {
  if (e.target === modalRenovar) {
    modalRenovar.classList.remove("mostrar");
  }
});

document.getElementById("btn-concluir-renovacao").addEventListener("click", function () {
  if (!novaDataFormatada) return;

  if (cardLivroAtual) {
    const caixaData = cardLivroAtual.querySelector(".data-devolucao-perfil");
    if (caixaData) {
      caixaData.textContent = novaDataFormatada;
    }

    cardLivroAtual.classList.remove("atrasado", "card-atrasado-perfil");
    cardLivroAtual.querySelectorAll("*").forEach(function (el) {
      if (el.children.length === 0 && el.textContent.toUpperCase().includes("ATRASADO")) {
        el.remove();
      }
    });

    atualizarBotoesRenovar();
  }

  modalRenovar.classList.remove("mostrar");
});


//=================================================================================
//------------------- Dados Reais dos Livros & Integração com Acervo -------------<>
//=================================================================================

const catalogoDadosLivros = {
  "pequeno príncipe": {
    autor: "Antoine de Saint-Exupéry",
    categorias: ["Fábula", "Infantojuvenil", "Filosofia"],
    disponiveis: "12",
    nota: "4.8",
    descricao: "O Pequeno Príncipe, escrito e ilustrado por Antoine de Saint-Exupéry e publicado em 1943, acompanha um piloto que cai com seu avião no deserto do Saara e conhece um jovem príncipe vindo do asteroide B-612. Através de suas viagens por outros planetas, a obra reflete com sensibilidade sobre amizade, amor, responsabilidade e o que realmente importa na vida."
  },
  "o pequeno príncipe": {
    autor: "Antoine de Saint-Exupéry",
    categorias: ["Fábula", "Infantojuvenil", "Filosofia"],
    disponiveis: "12",
    nota: "4.8",
    descricao: "O Pequeno Príncipe, escrito e ilustrado por Antoine de Saint-Exupéry e publicado em 1943, acompanha um piloto que cai com seu avião no deserto do Saara e conhece um jovem príncipe vindo do asteroide B-612. Através de suas viagens por outros planetas, a obra reflete com sensibilidade sobre amizade, amor, responsabilidade e o que realmente importa na vida."
  },
  "harry potter e a pedra filosofal": {
    autor: "J.K. Rowling",
    categorias: ["Fantasia", "Aventura"],
    disponiveis: "8",
    nota: "4.9",
    descricao: "Harry Potter é um garoto órfão que vive infeliz com seus tios até descobrir, aos 11 anos, que é um bruxo. Convidado a estudar na Escola de Magia e Bruxaria de Hogwarts, ele faz grandes amigos e desvenda o mistério por trás da Pedra Filosofal."
  },
  "1984": {
    autor: "George Orwell",
    categorias: ["Ficção científica", "Distopia", "Drama"],
    disponiveis: "10",
    nota: "4.7",
    descricao: "Clássico distópico de George Orwell publicado em 1949, retrata a vida de Winston Smith em uma sociedade totalitária governada pelo Partido e vigiada constantemente pelo Grande Irmão, onde até os pensamentos são controlados."
  },
  "dom casmurro": {
    autor: "Machado de Assis",
    categorias: ["Romance", "Drama", "Clássico"],
    disponiveis: "14",
    nota: "4.6",
    descricao: "Publicado em 1899, Dom Casmurro traz Bento Santiago narrando suas memórias desde a juventude e seu intenso romance com Capitu, marcado pela dúvida sobre uma possível traição com seu melhor amigo, Escobar."
  },
  "o senhor dos anéis": {
    autor: "J.R.R. Tolkien",
    categorias: ["Fantasia", "Aventura"],
    disponiveis: "6",
    nota: "5.0",
    descricao: "Em uma terra fantástica e única, o hobbit Frodo Bolseiro recebe a missão de destruir o Um Anel nas chamas da Montanha da Perdição antes que o Senhor do Escuro, Sauron, recupere seu poder."
  },
  "o alquimista": {
    autor: "Paulo Coelho",
    categorias: ["Aventura", "Drama", "Ficção"],
    disponiveis: "11",
    nota: "4.5",
    descricao: "Santiago, um jovem pastor da Andaluzia, parte em uma jornada pelo deserto do Saara rumo às pirâmides do Egito em busca de um tesouro sonhado, descobrindo pelo caminho os sinais do universo e sua Lenda Pessoal."
  },
  "a revolução dos bichos": {
    autor: "George Orwell",
    categorias: ["Sátira", "Ficção", "Clássico"],
    disponiveis: "9",
    nota: "4.8",
    descricao: "Cansados da exploração dos humanos, os animais da Granja do Solar lideram uma revolução para construir uma sociedade justa e igualitária, mas logo os porcos assumem o poder e reproduzem a mesma tirania."
  },
  "a ilha do tesouro": {
    autor: "Robert Louis Stevenson",
    categorias: ["Aventura", "Clássico"],
    disponiveis: "7",
    nota: "4.5",
    descricao: "O jovem Jim Hawkins encontra o mapa de um tesouro escondido pelo temido Capitão Flint e embarca em uma expedição marítima repleta de piratas, motins e perigos ao lado do astuto Long John Silver."
  },
  "a volta ao mundo em 80 dias": {
    autor: "Júlio Verne",
    categorias: ["Aventura", "Clássico"],
    disponiveis: "10",
    nota: "4.6",
    descricao: "O excêntrico cavalheiro inglês Phileas Fogg aposta metade de sua fortuna que consegue dar a volta completa ao mundo em apenas 80 dias, acompanhado por seu fiel mordomo Passepartout."
  },
  "robinson crusoé": {
    autor: "Daniel Defoe",
    categorias: ["Aventura", "Drama"],
    disponiveis: "8",
    nota: "4.4",
    descricao: "Único sobrevivente de um naufrágio, Robinson Crusoé passa décadas isolado em uma ilha deserta, aprendendo a construir abrigo, cultivar alimentos e sobreviver diante das adversidades da natureza."
  },
  "o hobbit": {
    autor: "J.R.R. Tolkien",
    categorias: ["Fantasia", "Aventura"],
    disponiveis: "13",
    nota: "4.9",
    descricao: "Publicado em 1937 por J.R.R. Tolkien, O Hobbit acompanha a inesperada jornada de Bilbo Bolseiro ao lado do mago Gandalf e treze anões para recuperar o reino e o tesouro guardados pelo dragão Smaug."
  },
  "vinte mil léguas submarinas": {
    autor: "Júlio Verne",
    categorias: ["Aventura", "Ficção científica"],
    disponiveis: "7",
    nota: "4.6",
    descricao: "O professor Pierre Aronnax embarca no extraordinário submarino Náutilus, comandado pelo misterioso Capitão Nemo, para explorar as profundezas e maravilhas dos oceanos."
  },
  "viagem ao centro da terra": {
    autor: "Júlio Verne",
    categorias: ["Aventura", "Ficção científica"],
    disponiveis: "9",
    nota: "4.5",
    descricao: "Após decifrar um manuscrito rúnico antigo, o professor Otto Lidenbrock e seu sobrinho Axel descem pela cratera de um vulcão na Islândia rumo a um mundo subterrâneo pré-histórico."
  },
  "as aventuras de tom sawyer": {
    autor: "Mark Twain",
    categorias: ["Aventura", "Infantojuvenil"],
    disponiveis: "11",
    nota: "4.5",
    descricao: "Às margens do rio Mississippi, o travesso Tom Sawyer e seu amigo Huckleberry Finn vivem travessuras na infância e acabam testemunhando um crime que muda suas vidas."
  },
  "orgulho e preconceito": {
    autor: "Jane Austen",
    categorias: ["Romance", "Clássico"],
    disponiveis: "15",
    nota: "4.8",
    descricao: "Na Inglaterra do século XIX, a espirituosa Elizabeth Bennet e o orgulhoso Sr. Darcy precisam superar julgamentos precipitados e diferenças sociais para reconhecerem seus verdadeiros sentimentos."
  },
  "como eu era antes de você": {
    autor: "Jojo Moyes",
    categorias: ["Romance", "Drama"],
    disponiveis: "6",
    nota: "4.7",
    descricao: "Louisa Clark aceita trabalhar como cuidadora de Will Traynor, um jovem rico e ativo que ficou tetraplégico após um acidente. Aos poucos, os dois transformam a maneira como enxergam a vida."
  },
  "a culpa é das estrelas": {
    autor: "John Green",
    categorias: ["Romance", "Drama"],
    disponiveis: "12",
    nota: "4.7",
    descricao: "Hazel Grace Lancaster e Augustus Waters se conhecem em um grupo de apoio para jovens com câncer e embarcam em uma emocionante história de amor, humor e descobertas."
  },
  "jane eyre": {
    autor: "Charlotte Brontë",
    categorias: ["Romance", "Drama", "Clássico"],
    disponiveis: "8",
    nota: "4.6",
    descricao: "Após uma infância difícil em um internato, Jane Eyre torna-se preceptora na mansão Thornfield Hall, onde se apaixona pelo enigmático Sr. Rochester e descobre um segredo sombrio."
  },
  "o morro dos ventos uivantes": {
    autor: "Emily Brontë",
    categorias: ["Romance", "Drama", "Clássico"],
    disponiveis: "7",
    nota: "4.5",
    descricao: "A paixão obsessiva e devastadora entre Heathcliff e Catherine Earnshaw atravessa gerações nas sombrias charnecas de Yorkshire."
  },
  "razão e sensibilidade": {
    autor: "Jane Austen",
    categorias: ["Romance", "Clássico"],
    disponiveis: "10",
    nota: "4.5",
    descricao: "Após a morte do pai, as irmãs Elinor e Marianne Dashwood enfrentam dificuldades financeiras e desilusões amorosas, equilibrando prudência e emoção."
  },
  "um dia": {
    autor: "David Nicholls",
    categorias: ["Romance", "Drama"],
    disponiveis: "9",
    nota: "4.6",
    descricao: "Dexter e Emma se conhecem na noite de formatura em 1988 e têm suas vidas acompanhadas sempre na mesma data, 15 de julho, ao longo de vinte anos."
  },
  "percy jackson e o ladrão de raios": {
    autor: "Rick Riordan",
    categorias: ["Fantasia", "Aventura", "Ficção"],
    disponiveis: "14",
    nota: "4.8",
    descricao: "Percy Jackson descobre ser um semideus, filho de Poseidon, e precisa cruzar os Estados Unidos para recuperar o raio-mestre de Zeus e evitar uma guerra entre os deuses do Olimpo."
  },
  "alice no país das maravilhas": {
    autor: "Lewis Carroll",
    categorias: ["Fantasia", "Ficção", "Clássico"],
    disponiveis: "16",
    nota: "4.7",
    descricao: "Ao seguir um Coelho Branco apressado, Alice cai em uma toca e entra em um universo surreal repleto de enigmas, criaturas excêntricas e a temida Rainha de Copas."
  },
  "a bússola de ouro": {
    autor: "Philip Pullman",
    categorias: ["Fantasia", "Ficção", "Aventura"],
    disponiveis: "8",
    nota: "4.6",
    descricao: "Em um mundo paralelo onde as almas humanas assumem a forma de animais companheiros, a jovem Lyra Belacqua viaja até o extremo Norte para resgatar crianças desaparecidas."
  },
  "a máquina do tempo": {
    autor: "H.G. Wells",
    categorias: ["Ficção científica", "Aventura"],
    disponiveis: "10",
    nota: "4.5",
    descricao: "Um inventor vitoriano constrói um dispositivo capaz de viajar pela quarta dimensão e avança milhares de anos no futuro, encontrando a humanidade dividida entre os pacíficos Eloi e os subterrâneos Morlocks."
  },
  "duna": {
    autor: "Frank Herbert",
    categorias: ["Ficção científica", "Aventura"],
    disponiveis: "5",
    nota: "4.9",
    descricao: "No planeta desértico Arrakis, única fonte da valiosa especiaria melange, o jovem Paul Atreides enfrenta traições políticas e assume seu destino entre os misteriosos Fremen."
  },
  "jogos vorazes": {
    autor: "Suzanne Collins",
    categorias: ["Ficção científica", "Aventura", "Distopia"],
    disponiveis: "11",
    nota: "4.8",
    descricao: "Em Panem, Katniss Everdeen se oferece no lugar da irmã mais nova para participar dos Jogos Vorazes, uma competição televisionada onde apenas um tributo pode sobreviver."
  },
  "fahrenheit 451": {
    autor: "Ray Bradbury",
    categorias: ["Ficção científica", "Distopia"],
    disponiveis: "9",
    nota: "4.7",
    descricao: "Em uma sociedade futura onde os livros são proibidos e incinerados pelos bombeiros, Guy Montag começa a questionar seu trabalho e a buscar o conhecimento proibido."
  },
  "assassinato no expresso do oriente": {
    autor: "Agatha Christie",
    categorias: ["Suspense", "Mistério"],
    disponiveis: "12",
    nota: "4.8",
    descricao: "Quando uma nevasca paralisa o luxuoso trem Expresso do Oriente e um passageiro é encontrado morto em sua cabine, o detetive Hercule Poirot precisa descobrir qual dos viajantes é o assassino."
  },
  "manual de assassinato para boas garotas": {
    autor: "Holly Jackson",
    categorias: ["Suspense", "Mistério"],
    disponiveis: "7",
    nota: "4.8",
    descricao: "Cinco anos após um crime que abalou sua cidade, a estudante Pippa Fitz-Amobi decide reabrir o caso como projeto escolar e descobre que o verdadeiro culpado ainda está à solta."
  },
  "o cão dos baskerville": {
    autor: "Arthur Conan Doyle",
    categorias: ["Suspense", "Mistério", "Clássico"],
    disponiveis: "10",
    nota: "4.7",
    descricao: "Sherlock Holmes e o Dr. Watson investigam uma antiga maldição familiar e uma criatura fantasmagórica que assombra os pântanos de Devonshire."
  },
  "um de nós está mentindo": {
    autor: "Karen M. McManus",
    categorias: ["Suspense", "Mistério"],
    disponiveis: "8",
    nota: "4.6",
    descricao: "Cinco alunos entram em uma sala de detenção no colégio Bayview, mas o criador de um aplicativo de fofocas morre antes do fim da aula, tornando os outros quatro suspeitos."
  },
  "garota exemplar": {
    autor: "Gillian Flynn",
    categorias: ["Suspense", "Mistério", "Drama"],
    disponiveis: "6",
    nota: "4.7",
    descricao: "No dia de seu quinto aniversário de casamento, Amy Dunne desaparece sem deixar vestígios, e cada pista encontrada pela polícia aponta para seu marido, Nick."
  },
  "a paciente silenciosa": {
    autor: "Alex Michaelides",
    categorias: ["Suspense", "Mistério"],
    disponiveis: "5",
    nota: "4.9",
    descricao: "Alicia Berenson atira cinco vezes no rosto do marido e nunca mais pronuncia uma única palavra. Anos depois, um psicoterapeuta forense tenta desvendar o motivo de seu silêncio."
  },
  "o código da vinci": {
    autor: "Dan Brown",
    categorias: ["Suspense", "Mistério", "Aventura"],
    disponiveis: "13",
    nota: "4.6",
    descricao: "Um assassinato dentro do Museu do Louvre coloca o simbologista Robert Langdon na trilha de enigmas ocultos nas obras de Leonardo da Vinci e de uma sociedade secreta milenar."
  }
};

// 1. INJETAR LIVROS CADASTRADOS NA PÁGINA DE ACERVO (pesquisa-acervo.html) E APLICAR BUSCA
const campoAcervo = document.querySelector(".input-busca-biblioteca");

if (campoAcervo) {
  const livrosCustom = JSON.parse(localStorage.getItem("bookrooms_livros_custom") || "{}");
  const listaCustom = Object.values(livrosCustom);

  // Localiza um card modelo já existente no acervo para clonar a mesma estrutura visual
  const cardModeloAcervo = document.querySelector(".card-livro-acervo, .card-livro, .item-livro-acervo, main article");

  if (cardModeloAcervo && listaCustom.length > 0) {
    const containerAcervo = cardModeloAcervo.parentElement;

    listaCustom.forEach(function (livro) {
      // Evita duplicar caso o título já exista na página
      const jaExiste = Array.from(containerAcervo.children).some(function (el) {
        return el.textContent.toLowerCase().includes(livro.titulo.toLowerCase());
      });
      if (jaExiste) return;

      const novoCard = cardModeloAcervo.cloneNode(true);
      novoCard.classList.add("card-livro-acervo");

      const tituloCard = novoCard.querySelector("h2, h3, h4, strong, .titulo-livro-acervo");
      if (tituloCard) tituloCard.textContent = livro.titulo;

      const imgCard = novoCard.querySelector("img");
      if (imgCard && livro.capa) {
        imgCard.src = livro.capa;
        imgCard.alt = "Capa de " + livro.titulo;
      }

      const paragrafos = novoCard.querySelectorAll("p, span");
      paragrafos.forEach(function (p) {
        const txt = p.textContent.toLowerCase();
        if (txt.includes("autor")) {
          p.textContent = "Autor: " + livro.autor;
        } else if (txt.includes("gênero") || txt.includes("genero") || txt.includes("categoria")) {
          p.textContent = "Gênero: " + livro.categorias.join(", ");
        } else if (p.textContent.trim().length > 35 && !txt.includes("★")) {
          p.textContent = livro.descricao;
        }
      });

      containerAcervo.prepend(novoCard);
    });
  }

  // Função para filtrar os livros do acervo pelo texto digitado
  function filtrarLivrosAcervo(termo) {
    const busca = termo.trim().toLowerCase();
    const cards = document.querySelectorAll(".card-livro-acervo, .card-livro, .item-livro-acervo, main article");

    cards.forEach(function (card) {
      if (busca === "" || card.textContent.toLowerCase().includes(busca)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  }

  const buscaUrl = new URLSearchParams(window.location.search).get("busca");
  if (buscaUrl) {
    campoAcervo.value = buscaUrl;
    filtrarLivrosAcervo(buscaUrl);
  }

  campoAcervo.addEventListener("input", function () {
    filtrarLivrosAcervo(campoAcervo.value);
  });
}

// 2. CAPTURA O LIVRO CLICADO NA HOME OU NO ACERVO E SALVA SEUS DADOS REAIS
const paginaDestinoLivro = "tela-livros.html";

document.addEventListener("click", function (e) {
  if (e.target.closest(".home-biblioteca-seta, .home-biblioteca-seta-esquerda, .home-biblioteca-seta-direita, button, input, .aba-flutuante")) {
    return;
  }

  const livroClicado = e.target.closest(".home-biblioteca-card, .home-biblioteca-livro-destaque, .card-livro-acervo, .card-livro, .item-livro-acervo, main article");
  if (!livroClicado) return;

  const tituloEl = livroClicado.querySelector(".home-biblioteca-titulo-livro, .home-biblioteca-titulo-destaque, h2, h3, h4, strong");
  const imgEl = livroClicado.querySelector("img");
  const resumoEl = livroClicado.querySelector(".home-biblioteca-resumo, p");

  const titulo = tituloEl ? tituloEl.textContent.trim() : "Livro";
  const capa = imgEl ? imgEl.src : "";
  const resumoCard = resumoEl ? resumoEl.textContent.trim() : "";

  const chave = titulo.toLowerCase();
  const livrosCustom = JSON.parse(localStorage.getItem("bookrooms_livros_custom") || "{}");
  const infoCatalogo = livrosCustom[chave] || catalogoDadosLivros[chave] || {};

  const dadosLivroParaAbrir = {
    titulo: titulo,
    capa: capa || infoCatalogo.capa || "",
    autor: infoCatalogo.autor || "Autor não informado",
    categorias: infoCatalogo.categorias || ["Literatura"],
    disponiveis: infoCatalogo.disponiveis || "10",
    nota: infoCatalogo.nota || "4.5",
    descricao: infoCatalogo.descricao || resumoCard || "Descrição não disponível."
  };

  localStorage.setItem("bookrooms_livro_selecionado", JSON.stringify(dadosLivroParaAbrir));
  window.location.href = pastaBib + paginaDestinoLivro;
});

// 3. PREENCHE A TELA DE DETALHES DO LIVRO (tela-livro.html) COM OS DADOS SALVOS
const tituloTelaLivro = document.getElementById("titulo-livro");

if (tituloTelaLivro) {
  const salvo = localStorage.getItem("bookrooms_livro_selecionado");
  if (salvo) {
    const livro = JSON.parse(salvo);

    tituloTelaLivro.textContent = livro.titulo;

    const autorEl = document.getElementById("autor-livro");
    if (autorEl) autorEl.textContent = livro.autor;

    const dispEl = document.getElementById("disponibilidade-livro");
    if (dispEl) dispEl.textContent = livro.disponiveis;

    const descEl = document.querySelector(".descricao p");
    if (descEl) descEl.textContent = livro.descricao;

    const categoriasEl = document.getElementById("categorias-livro");
    if (categoriasEl && Array.isArray(livro.categorias)) {
      categoriasEl.replaceChildren();
      livro.categorias.forEach(function (cat) {
        const span = document.createElement("span");
        span.textContent = cat;
        categoriasEl.appendChild(span);
      });
    }

    if (livro.capa) {
      const imgCapaTelaLivro =
        document.querySelector(".capa-livro img, .livro-capa img, #capa-livro, main img[alt*='Capa'], main img[alt*='livro']");
      if (imgCapaTelaLivro) {
        imgCapaTelaLivro.src = livro.capa;
        imgCapaTelaLivro.alt = "Capa de " + livro.titulo;
      }
    }
  }
}   

//

//==================================================================================
//------------------- Tela de Login-----------------------------------------------<>
//==================================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Se NÃO estiver na tela de login, exibe o aviso de qual modo o usuário usou para entrar
  if (!document.body.classList.contains('login-pagina')) {
    exibirAvisoSessaoLogada();
    return;
  }

  // Se quiser usar o login REAL do Google, cole seu Client ID aqui.
  // Deixando vazio (''), o botão abre um modal simulado do Google (100% front-end).
  const GOOGLE_CLIENT_ID = '';

  // Exige "@edu.sc.senai" e permite qualquer complemento depois (ex: .br, .com, etc.), sem espaços
  const REGEX_EMAIL_PROFESSOR = /^[^\s@]+@edu\.sc\.senai[^\s@]*$/i;

  const form = document.querySelector('.login-formulario');
  const inputUsuario = document.querySelector('input[name="usuario"]');
  const inputSenha = document.querySelector('input[name="senha"]');
  const radiosPerfil = document.querySelectorAll('input[name="perfil"]');
  const btnGoogle = document.querySelector('.login-botao-google');
  const linkRecuperar = document.querySelector('.login-link-recuperar');

  const placeholderOriginalUsuario = inputUsuario ? inputUsuario.placeholder : 'Email/Telefone';

  // Desativa balões padrão do navegador para usar a validação visual abaixo dos campos
  if (form) form.setAttribute('novalidate', '');

  // ==========================================
  // FUNÇÕES AUXILIARES DE PERFIL E VALIDAÇÃO
  // ==========================================
  function obterPerfilSelecionado() {
    const selecionado = document.querySelector('input[name="perfil"]:checked');
    return selecionado ? selecionado.value.toLowerCase() : 'aluno';
  }

  function ehEmailProfessor(email) {
    return REGEX_EMAIL_PROFESSOR.test(email.trim());
  }

  function mostrarErroCampo(input, mensagem) {
    if (!input) return;
    const campo = input.closest('.login-campo') || input.parentElement;

    input.style.borderColor = '#d93025';
    input.setAttribute('aria-invalid', 'true');

    let msgErro = campo.querySelector('.login-erro-msg');
    if (!msgErro) {
      msgErro = document.createElement('span');
      msgErro.className = 'login-erro-msg';
      Object.assign(msgErro.style, {
        display: 'block',
        color: '#d93025',
        fontSize: '0.82rem',
        marginTop: '6px',
        textAlign: 'left',
        lineHeight: '1.3'
      });
      campo.appendChild(msgErro);
    }

    msgErro.textContent = mensagem;
  }

  function limparErroCampo(input) {
    if (!input) return;
    const campo = input.closest('.login-campo') || input.parentElement;

    input.style.borderColor = '';
    input.removeAttribute('aria-invalid');

    const msgErro = campo.querySelector('.login-erro-msg');
    if (msgErro) msgErro.remove();
  }

  function validarCredencialUsuario(valor, perfil) {
    if (!valor) {
      return perfil === 'professor'
        ? 'Digite seu e-mail institucional.'
        : 'Preencha seu e-mail ou telefone.';
    }

    // Regra exclusiva para Professor (sem expor o domínio exigido na mensagem)
    if (perfil === 'professor') {
      if (!ehEmailProfessor(valor)) {
        return 'E-mail institucional inválido ou não autorizado.';
      }
      return null;
    }

    // Regra para Aluno: aceita telefone válido OU e-mail válido
    const apenasDigitos = valor.replace(/\D/g, '');
    const ehTelefone = /^[\d\s()+-]+$/.test(valor) && apenasDigitos.length >= 10 && apenasDigitos.length <= 13;

    if (!ehTelefone) {
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
      if (!emailValido) {
        return 'E-mail ou telefone inválido.';
      }
    }

    return null;
  }

  // ==========================================
  // AVISO VISUAL DO MODO SELECIONADO (ALUNO / PROFESSOR)
  // ==========================================
  let avisoModoLogin = null;

  if (inputUsuario) {
    const campoUsuario = inputUsuario.closest('.login-campo') || inputUsuario.parentElement;
    avisoModoLogin = document.createElement('div');
    avisoModoLogin.id = 'login-aviso-modo';
    Object.assign(avisoModoLogin.style, {
      fontSize: '0.82rem',
      padding: '8px 12px',
      borderRadius: '8px',
      marginBottom: '12px',
      lineHeight: '1.35',
      textAlign: 'left',
      transition: 'all 0.2s ease'
    });

    campoUsuario.parentNode.insertBefore(avisoModoLogin, campoUsuario);
  }

  function atualizarAvisoModoLogin() {
    const perfil = obterPerfilSelecionado();
    const ehProfessor = perfil === 'professor';

    if (avisoModoLogin) {
      if (ehProfessor) {
        avisoModoLogin.style.backgroundColor = '#fff7ed';
        avisoModoLogin.style.border = '1px solid #fdba74';
        avisoModoLogin.style.color = '#9a3412';
        avisoModoLogin.innerHTML =
          '<strong>Modo Professor:</strong> Coloque seu email institucional.';
      } else {
        avisoModoLogin.style.backgroundColor = '#eff6ff';
        avisoModoLogin.style.border = '1px solid #bfdbfe';
        avisoModoLogin.style.color = '#1e40af';
        avisoModoLogin.innerHTML =
          '<strong>Modo Aluno:</strong> Entre com seu email ou telefone';
      }
    }

    if (inputUsuario) {
      inputUsuario.placeholder = ehProfessor
        ? 'Email institucional'
        : placeholderOriginalUsuario;
      limparErroCampo(inputUsuario);
    }

    const msgGoogleAnterior = document.getElementById('login-erro-google');
    if (msgGoogleAnterior) msgGoogleAnterior.remove();
  }

  radiosPerfil.forEach((radio) => {
    radio.addEventListener('change', atualizarAvisoModoLogin);
  });

  atualizarAvisoModoLogin();

  // Remove o erro assim que o usuário volta a digitar
  if (inputUsuario) {
    inputUsuario.addEventListener('input', () => limparErroCampo(inputUsuario));
  }
  if (inputSenha) {
    inputSenha.addEventListener('input', () => limparErroCampo(inputSenha));
  }

  // ==========================================
  // 1. OLHINHO PARA MOSTRAR / OCULTAR SENHA
  // ==========================================
  if (inputSenha) {
    const wrapperSenha = document.createElement('div');
    Object.assign(wrapperSenha.style, {
      position: 'relative',
      width: '100%'
    });

    inputSenha.parentNode.insertBefore(wrapperSenha, inputSenha);
    wrapperSenha.appendChild(inputSenha);
    inputSenha.style.paddingRight = '42px';

    const btnOlho = document.createElement('button');
    btnOlho.type = 'button';
    btnOlho.className = 'login-toggle-senha';
    btnOlho.setAttribute('aria-label', 'Mostrar senha');
    btnOlho.innerHTML = '<i class="fa-solid fa-eye"></i>';

    Object.assign(btnOlho.style, {
      position: 'absolute',
      right: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: '#555',
      fontSize: '1rem',
      padding: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    });

    btnOlho.addEventListener('click', () => {
      const estaOculta = inputSenha.type === 'password';
      inputSenha.type = estaOculta ? 'text' : 'password';

      const icone = btnOlho.querySelector('i');
      icone.classList.toggle('fa-eye', !estaOculta);
      icone.classList.toggle('fa-eye-slash', estaOculta);
      btnOlho.setAttribute('aria-label', estaOculta ? 'Ocultar senha' : 'Mostrar senha');
    });

    wrapperSenha.appendChild(btnOlho);
  }

  // ==========================================
  // SALVAR SESSÃO E REDIRECIONAR
  // ==========================================
  function finalizarLogin(dadosUsuario) {
    localStorage.setItem('bookrooms_usuario', JSON.stringify(dadosUsuario));
    window.location.href = 'index.html';
  }

  // ==========================================
  // 2. LOGIN TRADICIONAL (VALIDAÇÃO INLINE)
  // ==========================================
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const usuario = inputUsuario.value.trim();
      const senha = inputSenha.value.trim();
      const perfil = obterPerfilSelecionado();

      limparErroCampo(inputUsuario);
      limparErroCampo(inputSenha);

      let primeiroCampoComErro = null;

      const erroUsuario = validarCredencialUsuario(usuario, perfil);
      if (erroUsuario) {
        mostrarErroCampo(inputUsuario, erroUsuario);
        primeiroCampoComErro = inputUsuario;
      }

      if (!senha) {
        mostrarErroCampo(inputSenha, 'Digite sua senha.');
        if (!primeiroCampoComErro) primeiroCampoComErro = inputSenha;
      } else if (senha.length < 4) {
        mostrarErroCampo(inputSenha, 'Senha inválida.');
        if (!primeiroCampoComErro) primeiroCampoComErro = inputSenha;
      }

      if (primeiroCampoComErro) {
        primeiroCampoComErro.focus();
        return;
      }

      finalizarLogin({
        nome: usuario.includes('@') ? usuario.split('@')[0] : usuario,
        email: usuario,
        perfil: perfil,
        foto: null,
        provedor: 'local',
        modoLogin: usuario.includes('@') ? 'E-mail e senha' : 'Telefone e senha'
      });
    });
  }

  // ==========================================
  // 3. ESQUECI MINHA SENHA (MODAL SEM PROMPT)
  // ==========================================
  if (linkRecuperar) {
    linkRecuperar.addEventListener('click', (event) => {
      event.preventDefault();
      abrirModalRecuperarSenha();
    });
  }

  function abrirModalRecuperarSenha() {
    const modalExistente = document.getElementById('modal-recuperar-senha');
    if (modalExistente) modalExistente.remove();

    const perfilAtual = obterPerfilSelecionado();
    const ehProfessor = perfilAtual === 'professor';

    const overlay = document.createElement('div');
    overlay.id = 'modal-recuperar-senha';
    Object.assign(overlay.style, {
      position: 'fixed',
      inset: '0',
      backgroundColor: 'rgba(0, 0, 0, 0.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: '9999',
      fontFamily: 'Arial, sans-serif'
    });

    overlay.innerHTML = `
      <div style="background:#fff; width:90%; max-width:380px; border-radius:12px; padding:24px; box-shadow:0 10px 30px rgba(0,0,0,0.25); color:#202124;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <h2 style="font-size:18px; margin:0;">Recuperar senha</h2>
          <button type="button" id="fechar-modal-recuperar" style="background:none; border:none; font-size:20px; cursor:pointer; color:#5f6368;">&times;</button>
        </div>

        <p style="font-size:13px; color:#5f6368; margin:0 0 14px;">
          ${ehProfessor
            ? 'Informe seu e-mail institucional para receber as instruções.'
            : 'Informe o e-mail ou telefone cadastrado para receber as instruções.'}
        </p>

        <form id="form-recuperar-senha" novalidate>
          <input
            type="text"
            id="input-recuperar-contato"
            placeholder="${ehProfessor ? 'Email institucional' : 'Email/Telefone'}"
            style="width:100%; box-sizing:border-box; padding:10px 12px; border:1px solid #dadce0; border-radius:8px; font-size:14px; outline:none;"
          />
          <span id="msg-recuperar-status" style="display:block; font-size:12px; margin-top:6px; min-height:16px;"></span>

          <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:14px;">
            <button type="button" id="cancelar-modal-recuperar" style="padding:9px 14px; border:1px solid #dadce0; border-radius:8px; background:#fff; cursor:pointer; font-size:13px; color:#3c4043;">
              Cancelar
            </button>
            <button type="submit" style="padding:9px 16px; border:none; border-radius:8px; background:#1a73e8; color:#fff; cursor:pointer; font-size:13px; font-weight:600;">
              Enviar
            </button>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(overlay);

    const fechar = () => overlay.remove();
    const inputContato = overlay.querySelector('#input-recuperar-contato');
    const msgStatus = overlay.querySelector('#msg-recuperar-status');

    overlay.querySelector('#fechar-modal-recuperar').addEventListener('click', fechar);
    overlay.querySelector('#cancelar-modal-recuperar').addEventListener('click', fechar);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) fechar();
    });

    inputContato.addEventListener('input', () => {
      inputContato.style.borderColor = '#dadce0';
      msgStatus.textContent = '';
    });

    overlay.querySelector('#form-recuperar-senha').addEventListener('submit', (e) => {
      e.preventDefault();
      const valor = inputContato.value.trim();
      const erro = validarCredencialUsuario(valor, perfilAtual);

      if (erro) {
        inputContato.style.borderColor = '#d93025';
        msgStatus.style.color = '#d93025';
        msgStatus.textContent = erro;
        inputContato.focus();
        return;
      }

      inputContato.style.borderColor = '#188038';
      msgStatus.style.color = '#188038';
      msgStatus.textContent = `Instruções enviadas para ${valor}.`;

      setTimeout(fechar, 1800);
    });

    inputContato.focus();
  }

  // ==========================================
  // 4. LOGAR COM O GOOGLE (REAL OU SIMULADO)
  // ==========================================
  let googleTokenClient = null;

  function mostrarErroGoogle(mensagem) {
    if (!btnGoogle) return;
    let msg = document.getElementById('login-erro-google');
    if (!msg) {
      msg = document.createElement('span');
      msg.id = 'login-erro-google';
      Object.assign(msg.style, {
        display: 'block',
        color: '#d93025',
        fontSize: '0.82rem',
        marginTop: '8px',
        textAlign: 'center'
      });
      btnGoogle.insertAdjacentElement('afterend', msg);
    }
    msg.textContent = mensagem;
  }

  if (btnGoogle) {
    btnGoogle.addEventListener('click', () => {
      const msgAnterior = document.getElementById('login-erro-google');
      if (msgAnterior) msgAnterior.remove();

      const podeUsarGoogleReal =
        GOOGLE_CLIENT_ID &&
        window.google &&
        window.google.accounts &&
        window.google.accounts.oauth2;

      if (podeUsarGoogleReal) {
        if (!googleTokenClient) {
          googleTokenClient = window.google.accounts.oauth2.initTokenClient({
            client_id: GOOGLE_CLIENT_ID,
            scope: 'openid email profile',
            callback: async (respostaToken) => {
              if (respostaToken.error) {
                mostrarErroGoogle('Não foi possível concluir o login com o Google.');
                return;
              }

              try {
                const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                  headers: { Authorization: `Bearer ${respostaToken.access_token}` }
                });
                const perfilGoogle = await res.json();
                const perfilSelecionado = obterPerfilSelecionado();

                if (perfilSelecionado === 'professor' && !ehEmailProfessor(perfilGoogle.email || '')) {
                  mostrarErroGoogle('Esta conta não tem permissão para entrar como Professor.');
                  return;
                }

                finalizarLogin({
                  nome: perfilGoogle.name,
                  email: perfilGoogle.email,
                  foto: perfilGoogle.picture,
                  perfil: perfilSelecionado,
                  provedor: 'google',
                  modoLogin: 'Google'
                });
              } catch (erro) {
                console.error('Erro ao buscar perfil do Google:', erro);
                mostrarErroGoogle('Erro ao obter os dados da conta Google.');
              }
            }
          });
        }

        googleTokenClient.requestAccessToken();
      } else {
        abrirModalGoogleSimulado();
      }
    });
  }

  function abrirModalGoogleSimulado() {
    const modalExistente = document.getElementById('modal-google-simulado');
    if (modalExistente) modalExistente.remove();

    const perfilAtual = obterPerfilSelecionado();
    const ehProfessor = perfilAtual === 'professor';

    const contasTeste = [
      { nome: 'Lucas Mendes', email: 'lucas.mendes@gmail.com', inicial: 'L', cor: '#1a73e8' },
      { nome: 'Profa. Carla Souza', email: 'carla.souza@edu.sc.senai.br', inicial: 'C', cor: '#188038' }
    ];

    const overlay = document.createElement('div');
    overlay.id = 'modal-google-simulado';
    Object.assign(overlay.style, {
      position: 'fixed',
      inset: '0',
      backgroundColor: 'rgba(0, 0, 0, 0.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: '9999',
      fontFamily: 'Arial, sans-serif'
    });

    overlay.innerHTML = `
      <div style="background:#fff; width:90%; max-width:380px; border-radius:12px; padding:24px; box-shadow:0 10px 30px rgba(0,0,0,0.25); color:#202124;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" style="width:20px; height:20px;">
            <span style="font-size:14px; color:#5f6368;">Fazer login com o Google</span>
          </div>
          <button type="button" id="fechar-modal-google" style="background:none; border:none; font-size:20px; cursor:pointer; color:#5f6368;">&times;</button>
        </div>

        <h2 style="font-size:20px; margin:0 0 6px;">Escolha uma conta</h2>
        <p style="font-size:13px; color:#5f6368; margin:0 0 12px;">
          Entrando como <strong>${ehProfessor ? 'Professor' : 'Aluno'}</strong> no <strong>BookRooms</strong>
        </p>

        <div id="erro-modal-google" style="display:none; background:#fce8e6; color:#b3261e; border:1px solid #f5c2c0; border-radius:8px; padding:8px 10px; font-size:12px; margin-bottom:12px;"></div>

        <div id="lista-contas-google" style="display:flex; flex-direction:column; gap:8px;">
          ${contasTeste.map((conta, i) => `
            <button type="button" data-index="${i}" class="opcao-conta-google" style="display:flex; align-items:center; gap:12px; padding:10px; border:1px solid #dadce0; border-radius:8px; background:#fff; cursor:pointer; text-align:left;">
              <span style="width:36px; height:36px; border-radius:50%; background:${conta.cor}; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:bold; flex-shrink:0;">
                ${conta.inicial}
              </span>
              <span>
                <strong style="display:block; font-size:14px; color:#202124;">${conta.nome}</strong>
                <span style="font-size:12px; color:#5f6368;">${conta.email}</span>
              </span>
            </button>
          `).join('')}

          <button type="button" id="usar-outra-conta-google" style="padding:10px; border:1px solid #dadce0; border-radius:8px; background:#f8f9fa; cursor:pointer; font-size:13px; color:#3c4043; font-weight:500;">
            + Usar outra conta
          </button>

          <form id="form-outra-conta-google" style="display:none; flex-direction:column; gap:8px; margin-top:4px;" novalidate>
            <input
              type="email"
              id="input-outra-conta-email"
              placeholder="${ehProfessor ? 'Email institucional' : 'Seu email'}"
              style="width:100%; box-sizing:border-box; padding:10px 12px; border:1px solid #dadce0; border-radius:8px; font-size:14px; outline:none;"
            />
            <span id="erro-outra-conta-google" style="display:none; color:#d93025; font-size:12px;"></span>
            <button type="submit" style="padding:9px 14px; border:none; border-radius:8px; background:#1a73e8; color:#fff; cursor:pointer; font-size:13px; font-weight:600;">
              Continuar
            </button>
          </form>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const fechar = () => overlay.remove();
    const boxErroModal = overlay.querySelector('#erro-modal-google');

    overlay.querySelector('#fechar-modal-google').addEventListener('click', fechar);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) fechar();
    });

    overlay.querySelectorAll('.opcao-conta-google').forEach((botao) => {
      botao.addEventListener('click', () => {
        const conta = contasTeste[Number(botao.dataset.index)];

        if (ehProfessor && !ehEmailProfessor(conta.email)) {
          boxErroModal.textContent = 'Esta conta não tem permissão para entrar como Professor.';
          boxErroModal.style.display = 'block';
          return;
        }

        finalizarLogin({
          nome: conta.nome,
          email: conta.email,
          foto: null,
          perfil: perfilAtual,
          provedor: 'google-simulado',
          modoLogin: 'Google'
        });
      });
    });

    const btnOutraConta = overlay.querySelector('#usar-outra-conta-google');
    const formOutraConta = overlay.querySelector('#form-outra-conta-google');
    const inputOutroEmail = overlay.querySelector('#input-outra-conta-email');
    const erroOutroEmail = overlay.querySelector('#erro-outra-conta-google');

    btnOutraConta.addEventListener('click', () => {
      boxErroModal.style.display = 'none';
      formOutraConta.style.display = 'flex';
      btnOutraConta.style.display = 'none';
      inputOutroEmail.focus();
    });

    inputOutroEmail.addEventListener('input', () => {
      inputOutroEmail.style.borderColor = '#dadce0';
      erroOutroEmail.style.display = 'none';
    });

    formOutraConta.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailLimpo = inputOutroEmail.value.trim();

      if (ehProfessor) {
        if (!ehEmailProfessor(emailLimpo)) {
          inputOutroEmail.style.borderColor = '#d93025';
          erroOutroEmail.textContent = 'E-mail institucional inválido ou não autorizado.';
          erroOutroEmail.style.display = 'block';
          inputOutroEmail.focus();
          return;
        }
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) {
        inputOutroEmail.style.borderColor = '#d93025';
        erroOutroEmail.textContent = 'E-mail inválido.';
        erroOutroEmail.style.display = 'block';
        inputOutroEmail.focus();
        return;
      }

      finalizarLogin({
        nome: emailLimpo.split('@')[0],
        email: emailLimpo,
        foto: null,
        perfil: perfilAtual,
        provedor: 'google-simulado',
        modoLogin: 'Google'
      });
    });
  }
});
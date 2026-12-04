

//=================================================================================
//------------------- Carrossel de livros home --------------------------------<>
//==================================================================================

function homeBibliotecaRolarVitrine(idLista, direcao) {
  const lista = document.getElementById(idLista);
  if (!lista) return;

  // Distância equivalente a aproximadamente 2 cards + divisórias
  const distanciaRolagem = 450;
  const maxScroll = lista.scrollWidth - lista.clientWidth;

  if (direcao === 1) {
    // Se já estiver no fim, rotaciona de volta para o primeiro livro
    if (lista.scrollLeft >= maxScroll - 5) {
      lista.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      lista.scrollBy({ left: distanciaRolagem, behavior: 'smooth' });
    }
  } else {
    // Se estiver no início e clicar para a esquerda, rotaciona até o final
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

  // Avança ou retrocede em loop infinito entre os 3 livros
  indiceDestaqueAtual = (indiceDestaqueAtual + direcao + destaques.length) % destaques.length;

  destaques[indiceDestaqueAtual].classList.add('ativo');
}
//----------------------------------------------------------------------


//=============================================
/*---------------------------------------*/
/* POP-UPS DA TELA DE LIVROS -------------<>*/
/*---------------------------------------*/
//==============================================

// ELEMENTOS DO POP-UP DE CONFIRMAÇÃO
const popUpConfirmacao = document.getElementById("pop-up-confirmacao");

const tituloPopUp = document.getElementById("titulo-pop-up");

const mensagemPopUp = document.getElementById("mensagem-pop-up");

const botaoConfirmar = document.getElementById("confirmar-pop-up");

const botaoCancelar = document.getElementById("cancelar-pop-up");

const fecharConfirmacao = document.getElementById("fechar-confirmacao");

let acaoConfirmada = null;


// ABRIR POP-UP DE CONFIRMAÇÃO

function abrirConfirmacao(titulo, mensagem, acao) {

    tituloPopUp.textContent = titulo;
    mensagemPopUp.textContent = mensagem;

    botaoCancelar.hidden = false;
    botaoConfirmar.textContent = "Confirmar";

    acaoConfirmada = acao;

    popUpConfirmacao.hidden = false;

}


// FECHAR POP-UP DE CONFIRMAÇÃO

function fecharPopUpConfirmacao() {

    popUpConfirmacao.hidden = true;

    acaoConfirmada = null;

}


// MOSTRAR MENSAGEM

function mostrarMensagem(titulo, mensagem) {

    tituloPopUp.textContent = titulo;
    mensagemPopUp.textContent = mensagem;

    botaoCancelar.hidden = true;
    botaoConfirmar.textContent = "Fechar";

    acaoConfirmada = null;

    popUpConfirmacao.hidden = false;

}


// BOTÃO CONFIRMAR

botaoConfirmar.addEventListener("click", function() {

    if (acaoConfirmada !== null) {

        const acao = acaoConfirmada;

        fecharPopUpConfirmacao();

        acao();

    } else {

        fecharPopUpConfirmacao();

    }

});


// BOTÕES CANCELAR E FECHAR

botaoCancelar.addEventListener("click", fecharPopUpConfirmacao);

fecharConfirmacao.addEventListener("click", fecharPopUpConfirmacao);


// FECHAR AO CLICAR FORA DA JANELA

popUpConfirmacao.addEventListener("click", function(evento) {

    if (evento.target === popUpConfirmacao) {
        fecharPopUpConfirmacao();
    }

});


//---------------------------------------
// 1. POP-UP DE RENOVAR LIVRO
//---------------------------------------

const botaoRenovar = document.getElementById("botao-renovar");

botaoRenovar.addEventListener("click", function() {

    abrirConfirmacao(
        "Renovar livro",
        "Deseja realmente solicitar a renovação do empréstimo deste livro?",
        function() {

            mostrarMensagem(
                "Solicitação realizada!",
                "Sua solicitação de renovação foi registrada como demonstração."
            );

        }
    );

});


//---------------------------------------
// 2. POP-UP DE RESERVAR LIVRO
//---------------------------------------

const botaoReservar = document.getElementById("botao-reservar");

botaoReservar.addEventListener("click", function() {

    abrirConfirmacao(
        "Reservar livro",
        "Deseja realmente solicitar a reserva deste livro?",
        function() {

            mostrarMensagem(
                "Reserva solicitada!",
                "Sua solicitação de reserva foi registrada como demonstração."
            );

        }
    );

});


//---------------------------------------
// 3. POP-UP DE EXCLUIR LIVRO
//---------------------------------------

const botaoExcluir = document.getElementById("botao-excluir");

botaoExcluir.addEventListener("click", function() {

    abrirConfirmacao(
        "Excluir livro",
        "Tem certeza de que deseja excluir este livro?",
        function() {

            mostrarMensagem(
                "Confirmação recebida",
                "A exclusão foi simulada. O livro não foi removido permanentemente."
            );

        }
    );

});


//---------------------------------------
// 4. POP-UP DE EDITAR LIVRO
//---------------------------------------


// ELEMENTOS DA JANELA

const popUpEdicao = document.getElementById("pop-up-edicao");

const botaoEditar = document.getElementById("botao-editar");

const fecharEdicao = document.getElementById("fechar-edicao");

const cancelarEdicao = document.getElementById("cancelar-edicao");

const formEdicao = document.getElementById("form-edicao");


// CAMPOS DE EDIÇÃO

const campoTitulo = document.getElementById("editar-titulo");

const campoAutor = document.getElementById("editar-autor");

const campoCategorias = document.getElementById("editar-categorias");

const campoDescricao = document.getElementById("editar-descricao");

const campoDisponibilidade = document.getElementById(
    "editar-disponibilidade"
);


//---------------------------------------
// OPÇÕES DE CATEGORIAS
//---------------------------------------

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


// ADICIONAR OPÇÕES NA COMBO BOX

listaCategorias.forEach(function(categoria) {

    const opcao = document.createElement("option");

    opcao.value = categoria;
    opcao.textContent = categoria;

    campoCategorias.appendChild(opcao);

});


//---------------------------------------
// SELEÇÃO DE CATEGORIAS
//---------------------------------------

const botaoAdicionarCategoria = document.getElementById(
    "adicionar-categoria"
);

const areaCategoriasSelecionadas = document.getElementById(
    "categorias-selecionadas"
);

let categoriasEscolhidas = [];


// MOSTRAR CATEGORIAS SELECIONADAS

function atualizarCategoriasSelecionadas() {

    areaCategoriasSelecionadas.replaceChildren();

    categoriasEscolhidas.forEach(function(categoria) {

        const etiqueta = document.createElement("span");

        etiqueta.classList.add("categoria-selecionada");

        etiqueta.textContent = categoria;

        const botaoRemover = document.createElement("button");

        botaoRemover.type = "button";
        botaoRemover.classList.add("remover-categoria");
        botaoRemover.textContent = "×";
        botaoRemover.title = "Remover categoria";

        botaoRemover.addEventListener("click", function() {

            categoriasEscolhidas = categoriasEscolhidas.filter(
                function(item) {
                    return item !== categoria;
                }
            );

            atualizarCategoriasSelecionadas();

        });

        etiqueta.appendChild(botaoRemover);

        areaCategoriasSelecionadas.appendChild(etiqueta);

    });

}


// ADICIONAR CATEGORIA

botaoAdicionarCategoria.addEventListener("click", function() {

    const categoria = campoCategorias.value;

    if (categoria === "") {
        return;
    }

    if (categoriasEscolhidas.includes(categoria)) {
        return;
    }

    categoriasEscolhidas.push(categoria);

    atualizarCategoriasSelecionadas();

    campoCategorias.value = "";

});


//---------------------------------------
// ABRIR JANELA DE EDIÇÃO
//---------------------------------------

botaoEditar.addEventListener("click", function() {

    campoTitulo.value =
        document.getElementById("titulo-livro").textContent.trim();

    campoAutor.value =
        document.getElementById("autor-livro").textContent.trim();

    campoDescricao.value =
        document.querySelector(".descricao p").textContent.trim();

    campoDisponibilidade.value =
        document.getElementById("disponibilidade-livro").textContent.trim();


    // CARREGAR CATEGORIAS EXISTENTES

    const categorias = document.querySelectorAll(
        "#categorias-livro span"
    );

    categoriasEscolhidas = Array.from(categorias).map(
        function(categoria) {
            return categoria.textContent.trim();
        }
    );

    atualizarCategoriasSelecionadas();

    popUpEdicao.hidden = false;

});


//---------------------------------------
// FECHAR JANELA DE EDIÇÃO
//---------------------------------------

function fecharPopUpEdicao() {

    popUpEdicao.hidden = true;

}

fecharEdicao.addEventListener("click", fecharPopUpEdicao);

cancelarEdicao.addEventListener("click", fecharPopUpEdicao);


// FECHAR AO CLICAR FORA DA JANELA

popUpEdicao.addEventListener("click", function(evento) {

    if (evento.target === popUpEdicao) {
        fecharPopUpEdicao();
    }

});


//---------------------------------------
// SALVAR ALTERAÇÕES DO LIVRO
//---------------------------------------

formEdicao.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const novoTitulo = campoTitulo.value.trim();

    const novoAutor = campoAutor.value.trim();

    const novaDescricao = campoDescricao.value.trim();

    const novaDisponibilidade = campoDisponibilidade.value;


    // VERIFICAR SE EXISTE CATEGORIA

    if (categoriasEscolhidas.length === 0) {

        mostrarMensagem(
            "Atenção",
            "Selecione pelo menos uma categoria para o livro."
        );

        return;

    }


    // ATUALIZAR INFORMAÇÕES DO LIVRO

    document.getElementById("titulo-livro").textContent = novoTitulo;

    document.getElementById("autor-livro").textContent = novoAutor;

    document.getElementById("disponibilidade-livro").textContent =
        novaDisponibilidade;

    document.querySelector(".descricao p").textContent =
        novaDescricao;


    // ATUALIZAR CATEGORIAS

    const areaCategorias = document.getElementById("categorias-livro");

    areaCategorias.replaceChildren();

    categoriasEscolhidas.forEach(function(categoria) {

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


//---------------------------------------
// 5. POP-UP DE COMENTÁRIOS
//---------------------------------------

const campoComentario = document.getElementById("campo-comentario");

const botaoComentar = document.getElementById("botao-comentar");

const areaComentarios = document.querySelector(".area-comentarios");


// PUBLICAR COMENTÁRIO

botaoComentar.addEventListener("click", function() {

    const textoComentario = campoComentario.value.trim();

    if (textoComentario === "") {

        mostrarMensagem(
            "Comentário vazio",
            "Escreva alguma coisa antes de publicar seu comentário."
        );

        return;

    }


    // CRIAR NOVO COMENTÁRIO

    const novoComentario = document.createElement("div");

    novoComentario.classList.add("comentario");


    // INFORMAÇÕES DO USUÁRIO

    const usuario = document.createElement("div");

    usuario.classList.add("usuario");

    const avatar = document.createElement("span");

    avatar.classList.add("avatar");
    avatar.textContent = "V";

    const nome = document.createElement("strong");

    nome.textContent = "Você";

    usuario.appendChild(avatar);
    usuario.appendChild(nome);


    // TEXTO DO COMENTÁRIO

    const texto = document.createElement("p");

    texto.textContent = textoComentario;


    // BOTÕES DE CURTIR E NÃO CURTIR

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


    // ADICIONAR ELEMENTOS AO COMENTÁRIO

    novoComentario.appendChild(usuario);
    novoComentario.appendChild(texto);
    novoComentario.appendChild(acoes);

    areaComentarios.appendChild(novoComentario);


    // LIMPAR CAMPO DE TEXTO

    campoComentario.value = "";


    mostrarMensagem(
        "Comentário publicado!",
        "Sua avaliação foi adicionada à lista de comentários."
    );

});


//---------------------------------------
// CURTIR E NÃO CURTIR COMENTÁRIOS
//---------------------------------------

// UTILIZAMOS UM EVENTO NA ÁREA DE COMENTÁRIOS
// PARA FUNCIONAR TAMBÉM NOS NOVOS COMENTÁRIOS.

areaComentarios.addEventListener("click", function(evento) {

    const botao = evento.target.closest(".curtir, .nao-curtir");

    if (botao === null) {
        return;
    }

    const comentario = botao.closest(".comentario");

    const botaoCurtir = comentario.querySelector(".curtir");

    const botaoNaoCurtir = comentario.querySelector(".nao-curtir");

    const contadorCurtir = botaoCurtir.querySelector("span");

    const contadorNaoCurtir = botaoNaoCurtir.querySelector("span");

    let voto = comentario.dataset.voto || "";


    // VERIFICAR QUAL BOTÃO FOI CLICADO

    if (botao === botaoCurtir) {

        if (voto === "curtir") {

            contadorCurtir.textContent =
                Number(contadorCurtir.textContent) - 1;

            voto = "";

        } else {

            if (voto === "nao-curtir") {

                contadorNaoCurtir.textContent =
                    Number(contadorNaoCurtir.textContent) - 1;

            }

            contadorCurtir.textContent =
                Number(contadorCurtir.textContent) + 1;

            voto = "curtir";

        }

    } else {

        if (voto === "nao-curtir") {

            contadorNaoCurtir.textContent =
                Number(contadorNaoCurtir.textContent) - 1;

            voto = "";

        } else {

            if (voto === "curtir") {

                contadorCurtir.textContent =
                    Number(contadorCurtir.textContent) - 1;

            }

            contadorNaoCurtir.textContent =
                Number(contadorNaoCurtir.textContent) + 1;

            voto = "nao-curtir";

        }

    }


    // ATUALIZAR A REAÇÃO ESCOLHIDA

    comentario.dataset.voto = voto;

    botaoCurtir.classList.toggle("ativo", voto === "curtir");
  
  //-------------------------------------------------------------------------
  
  
  

    botaoNaoCurtir.classList.toggle("ativo", voto === "nao-curtir");

});


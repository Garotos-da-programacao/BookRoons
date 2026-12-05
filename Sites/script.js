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
  if (!popUpConfirmacao) return;

  tituloPopUp.textContent = titulo;
  mensagemPopUp.textContent = mensagem;

  botaoCancelar.hidden = false;
  botaoConfirmar.textContent = "Confirmar";

  acaoConfirmada = acao;

  popUpConfirmacao.hidden = false;
}

// FECHAR POP-UP DE CONFIRMAÇÃO
function fecharPopUpConfirmacao() {
  if (!popUpConfirmacao) return;

  popUpConfirmacao.hidden = true;
  acaoConfirmada = null;
}

// MOSTRAR MENSAGEM
function mostrarMensagem(titulo, mensagem) {
  if (!popUpConfirmacao) return;

  tituloPopUp.textContent = titulo;
  mensagemPopUp.textContent = mensagem;

  botaoCancelar.hidden = true;
  botaoConfirmar.textContent = "Fechar";

  acaoConfirmada = null;

  popUpConfirmacao.hidden = false;
}

// Só ativa os eventos dos pop-ups se eles existirem na página atual
if (popUpConfirmacao && botaoConfirmar && botaoCancelar && fecharConfirmacao) {
  botaoConfirmar.addEventListener("click", function() {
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

  popUpConfirmacao.addEventListener("click", function(evento) {
    if (evento.target === popUpConfirmacao) {
      fecharPopUpConfirmacao();
    }
  });
}

//---------------------------------------
// 1. POP-UP DE RENOVAR LIVRO
//---------------------------------------
const botaoRenovar = document.getElementById("botao-renovar");

if (botaoRenovar) {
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
}

//---------------------------------------
// 2. POP-UP DE RESERVAR LIVRO
//---------------------------------------
const botaoReservar = document.getElementById("botao-reservar");

if (botaoReservar) {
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
}

//---------------------------------------
// 3. POP-UP DE EXCLUIR LIVRO
//---------------------------------------
const botaoExcluir = document.getElementById("botao-excluir");

if (botaoExcluir) {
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
}

//---------------------------------------
// 4. POP-UP DE EDITAR LIVRO
//---------------------------------------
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
  listaCategorias.forEach(function(categoria) {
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
  if (!areaCategoriasSelecionadas) return;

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
      categoriasEscolhidas = categoriasEscolhidas.filter(function(item) {
        return item !== categoria;
      });
      atualizarCategoriasSelecionadas();
    });

    etiqueta.appendChild(botaoRemover);
    areaCategoriasSelecionadas.appendChild(etiqueta);
  });
}

if (botaoAdicionarCategoria && campoCategorias) {
  botaoAdicionarCategoria.addEventListener("click", function() {
    const categoria = campoCategorias.value;

    if (categoria === "" || categoriasEscolhidas.includes(categoria)) {
      return;
    }

    categoriasEscolhidas.push(categoria);
    atualizarCategoriasSelecionadas();
    campoCategorias.value = "";
  });
}

if (botaoEditar && popUpEdicao) {
  botaoEditar.addEventListener("click", function() {
    campoTitulo.value = document.getElementById("titulo-livro").textContent.trim();
    campoAutor.value = document.getElementById("autor-livro").textContent.trim();
    campoDescricao.value = document.querySelector(".descricao p").textContent.trim();
    campoDisponibilidade.value = document.getElementById("disponibilidade-livro").textContent.trim();

    const categorias = document.querySelectorAll("#categorias-livro span");
    categoriasEscolhidas = Array.from(categorias).map(function(categoria) {
      return categoria.textContent.trim();
    });

    atualizarCategoriasSelecionadas();
    popUpEdicao.hidden = false;
  });
}

function fecharPopUpEdicao() {
  if (!popUpEdicao) return;
  popUpEdicao.hidden = true;
}

if (fecharEdicao) fecharEdicao.addEventListener("click", fecharPopUpEdicao);
if (cancelarEdicao) cancelarEdicao.addEventListener("click", fecharPopUpEdicao);

if (popUpEdicao) {
  popUpEdicao.addEventListener("click", function(evento) {
    if (evento.target === popUpEdicao) {
      fecharPopUpEdicao();
    }
  });
}

if (formEdicao) {
  formEdicao.addEventListener("submit", function(evento) {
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
}

//---------------------------------------
// 5. POP-UP DE COMENTÁRIOS
//---------------------------------------
const campoComentario = document.getElementById("campo-comentario");
const botaoComentar = document.getElementById("botao-comentar");
const areaComentarios = document.querySelector(".area-comentarios");

if (botaoComentar && campoComentario && areaComentarios) {
  botaoComentar.addEventListener("click", function() {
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
  areaComentarios.addEventListener("click", function(evento) {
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


//------------------- Carrossel de livros home --------------------------------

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
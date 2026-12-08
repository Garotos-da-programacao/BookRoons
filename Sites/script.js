  //========================================
  // Catálogo de livros da biblioteca.
  //========================================
  const catalogoInicial = [
    {
      titulo: "O Pequeno Príncipe",
      capa: "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg",
      autor: "Antoine de Saint-Exupéry",
      categorias: ["Fábula", "Infantojuvenil", "Filosofia"],
      disponiveis: 12,
      nota: 4.8,
      descricao: "O Pequeno Príncipe, escrito e ilustrado por Antoine de Saint-Exupéry e publicado em 1943, acompanha um piloto que cai com seu avião no deserto do Saara e conhece um jovem príncipe vindo do asteroide B-612. Através de suas viagens por outros planetas, a obra reflete com sensibilidade sobre amizade, amor, responsabilidade e o que realmente importa na vida."
    },
    {
      titulo: "Harry Potter e a Pedra Filosofal",
      capa: "https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg",
      autor: "J.K. Rowling",
      categorias: ["Fantasia", "Aventura"],
      disponiveis: 8,
      nota: 4.9,
      descricao: "Harry Potter é um garoto órfão que vive infeliz com seus tios até descobrir, aos 11 anos, que é um bruxo. Convidado a estudar na Escola de Magia e Bruxaria de Hogwarts, ele faz grandes amigos e desvenda o mistério por trás da Pedra Filosofal."
    },
    {
      titulo: "1984",
      capa: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
      autor: "George Orwell",
      categorias: ["Ficção científica", "Distopia", "Drama"],
      disponiveis: 10,
      nota: 4.7,
      descricao: "Clássico distópico de George Orwell publicado em 1949, retrata a vida de Winston Smith em uma sociedade totalitária governada pelo Partido e vigiada constantemente pelo Grande Irmão, onde até os pensamentos são controlados."
    },
    {
      titulo: "Dom Casmurro",
      capa: "https://images.openai.com/static-rsc-4/eEZDKfoiqYsCGHHnbW2jZYjLfuXpZkWLyL8KhgyHz4l7F6ll4kiX-LGEWODt30YhX_BK0uQckLlgcgMIs1pUPyi3-qLz1AUpp067LF9ynqHof7N1P6UIhESvO4_eAseY1oBlTrnxBMZeX6JF_IUHIWdgSosmYNWo7WdAJOfWP1gAiRNZ0FyNM1F74E7snwX5?purpose=fullsize",
      autor: "Machado de Assis",
      categorias: ["Romance", "Drama", "Clássico"],
      disponiveis: 14,
      nota: 4.6,
      descricao: "Publicado em 1899, Dom Casmurro traz Bento Santiago narrando suas memórias desde a juventude e seu intenso romance com Capitu, marcado pela dúvida sobre uma possível traição com seu melhor amigo, Escobar."
    },
    {
      titulo: "O Senhor dos Anéis",
      capa: "https://covers.openlibrary.org/b/isbn/9780544003415-L.jpg",
      autor: "J.R.R. Tolkien",
      categorias: ["Fantasia", "Aventura"],
      disponiveis: 6,
      nota: 5.0,
      descricao: "Em uma terra fantástica e única, o hobbit Frodo Bolseiro recebe a missão de destruir o Um Anel nas chamas da Montanha da Perdição antes que o Senhor do Escuro, Sauron, recupere seu poder."
    },
    {
      titulo: "O Alquimista",
      capa: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
      autor: "Paulo Coelho",
      categorias: ["Aventura", "Drama", "Ficção"],
      disponiveis: 11,
      nota: 4.5,
      descricao: "Santiago, um jovem pastor da Andaluzia, parte em uma jornada pelo deserto do Saara rumo às pirâmides do Egito em busca de um tesouro sonhado, descobrindo pelo caminho os sinais do universo e sua Lenda Pessoal."
    },
    {
      titulo: "A Revolução dos Bichos",
      capa: "https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg",
      autor: "George Orwell",
      categorias: ["Sátira", "Ficção", "Clássico"],
      disponiveis: 9,
      nota: 4.8,
      descricao: "Cansados da exploração dos humanos, os animais da Granja do Solar lideram uma revolução para construir uma sociedade justa e igualitária, mas logo os porcos assumem o poder e reproduzem a mesma tirania."
    },
    {
      titulo: "A Ilha do Tesouro",
      capa: "https://covers.openlibrary.org/b/isbn/9780141321004-L.jpg",
      autor: "Robert Louis Stevenson",
      categorias: ["Aventura", "Clássico"],
      disponiveis: 7,
      nota: 4.5,
      descricao: "O jovem Jim Hawkins encontra o mapa de um tesouro escondido pelo temido Capitão Flint e embarca em uma expedição marítima repleta de piratas, motins e perigos ao lado do astuto Long John Silver."
    },
    {
      titulo: "A Volta ao Mundo em 80 Dias",
      capa: "https://covers.openlibrary.org/b/isbn/9780141321035-L.jpg",
      autor: "Júlio Verne",
      categorias: ["Aventura", "Clássico"],
      disponiveis: 10,
      nota: 4.6,
      descricao: "O excêntrico cavalheiro inglês Phileas Fogg aposta metade de sua fortuna que consegue dar a volta completa ao mundo em apenas 80 dias, acompanhado por seu fiel mordomo Passepartout."
    },
    {
      titulo: "Robinson Crusoé",
      capa: "https://covers.openlibrary.org/b/isbn/9780141439822-L.jpg",
      autor: "Daniel Defoe",
      categorias: ["Aventura", "Drama"],
      disponiveis: 8,
      nota: 4.4,
      descricao: "Único sobrevivente de um naufrágio, Robinson Crusoé passa décadas isolado em uma ilha deserta, aprendendo a construir abrigo, cultivar alimentos e sobreviver diante das adversidades da natureza."
    },
    {
      titulo: "O Hobbit",
      capa: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg",
      autor: "J.R.R. Tolkien",
      categorias: ["Fantasia", "Aventura"],
      disponiveis: 13,
      nota: 4.9,
      descricao: "Publicado em 1937 por J.R.R. Tolkien, O Hobbit acompanha a inesperada jornada de Bilbo Bolseiro ao lado do mago Gandalf e treze anões para recuperar o reino e o tesouro guardados pelo dragão Smaug."
    },
    {
      titulo: "Vinte Mil Léguas Submarinas",
      capa: "https://covers.openlibrary.org/b/isbn/9780140449266-L.jpg",
      autor: "Júlio Verne",
      categorias: ["Aventura", "Ficção científica"],
      disponiveis: 7,
      nota: 4.6,
      descricao: "O professor Pierre Aronnax embarca no extraordinário submarino Náutilus, comandado pelo misterioso Capitão Nemo, para explorar as profundezas e maravilhas dos oceanos."
    },
    {
      titulo: "Viagem ao Centro da Terra",
      capa: "https://covers.openlibrary.org/b/isbn/9780141441979-L.jpg",
      autor: "Júlio Verne",
      categorias: ["Aventura", "Ficção científica"],
      disponiveis: 9,
      nota: 4.5,
      descricao: "Após decifrar um manuscrito rúnico antigo, o professor Otto Lidenbrock e seu sobrinho Axel descem pela cratera de um vulcão na Islândia rumo a um mundo subterrâneo pré-histórico."
    },
    {
      titulo: "As Aventuras de Tom Sawyer",
      capa: "https://covers.openlibrary.org/b/isbn/9780143039563-L.jpg",
      autor: "Mark Twain",
      categorias: ["Aventura", "Infantojuvenil"],
      disponiveis: 11,
      nota: 4.5,
      descricao: "Às margens do rio Mississippi, o travesso Tom Sawyer e seu amigo Huckleberry Finn vivem travessuras na infância e acabam testemunhando um crime que muda suas vidas."
    },
    {
      titulo: "Orgulho e Preconceito",
      capa: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
      autor: "Jane Austen",
      categorias: ["Romance", "Clássico"],
      disponiveis: 15,
      nota: 4.8,
      descricao: "Na Inglaterra do século XIX, a espirituosa Elizabeth Bennet e o orgulhoso Sr. Darcy precisam superar julgamentos precipitados e diferenças sociais para reconhecerem seus verdadeiros sentimentos."
    },
    {
      titulo: "Como Eu Era Antes de Você",
      capa: "https://images.openai.com/static-rsc-4/Hl3f5Nl0FhaBv85-CEL1WbuyUGpWlQ6cK4v2rsbCs9tXzQzUvVKtvlMWZ9ZzyZ94yRZZDeJ1Nxqb2_iVspr11ZhnVbomb1Ey66hWTh8mPWLDk1Qg9vJN_TiIcaqWXVwLqvDHCZOun2dSFeGtsoAQC4T_YbcjxZrwVc4yQiakrxg?purpose=inline",
      autor: "Jojo Moyes",
      categorias: ["Romance", "Drama"],
      disponiveis: 6,
      nota: 4.7,
      descricao: "Louisa Clark aceita trabalhar como cuidadora de Will Traynor, um jovem rico e ativo que ficou tetraplégico após um acidente. Aos poucos, os dois transformam a maneira como enxergam a vida."
    },
    {
      titulo: "A Culpa é das Estrelas",
      capa: "https://covers.openlibrary.org/b/isbn/9780142424179-L.jpg",
      autor: "John Green",
      categorias: ["Romance", "Drama"],
      disponiveis: 12,
      nota: 4.7,
      descricao: "Hazel Grace Lancaster e Augustus Waters se conhecem em um grupo de apoio para jovens com câncer e embarcam em uma emocionante história de amor, humor e descobertas."
    },
    {
      titulo: "Jane Eyre",
      capa: "https://covers.openlibrary.org/b/isbn/9780141441146-L.jpg",
      autor: "Charlotte Brontë",
      categorias: ["Romance", "Drama", "Clássico"],
      disponiveis: 8,
      nota: 4.6,
      descricao: "Após uma infância difícil em um internato, Jane Eyre torna-se preceptora na mansão Thornfield Hall, onde se apaixona pelo enigmático Sr. Rochester e descobre um segredo sombrio."
    },
    {
      titulo: "O Morro dos Ventos Uivantes",
      capa: "https://covers.openlibrary.org/b/isbn/9780141439556-L.jpg",
      autor: "Emily Brontë",
      categorias: ["Romance", "Drama", "Clássico"],
      disponiveis: 7,
      nota: 4.5,
      descricao: "A paixão obsessiva e devastadora entre Heathcliff e Catherine Earnshaw atravessa gerações nas sombrias charnecas de Yorkshire."
    },
    {
      titulo: "Razão e Sensibilidade",
      capa: "https://covers.openlibrary.org/b/isbn/9780141439662-L.jpg",
      autor: "Jane Austen",
      categorias: ["Romance", "Clássico"],
      disponiveis: 10,
      nota: 4.5,
      descricao: "Após a morte do pai, as irmãs Elinor e Marianne Dashwood enfrentam dificuldades financeiras e desilusões amorosas, equilibrando prudência e emoção."
    },
    {
      titulo: "Um Dia",
      capa: "https://covers.openlibrary.org/b/isbn/9780307474728-L.jpg",
      autor: "David Nicholls",
      categorias: ["Romance", "Drama"],
      disponiveis: 9,
      nota: 4.6,
      descricao: "Dexter e Emma se conhecem na noite de formatura em 1988 e têm suas vidas acompanhadas sempre na mesma data, 15 de julho, ao longo de vinte anos."
    },
    {
      titulo: "Percy Jackson e o Ladrão de Raios",
      capa: "https://m.media-amazon.com/images/I/81mfMi0ni+L._UF1000,1000_QL80_.jpg",
      autor: "Rick Riordan",
      categorias: ["Fantasia", "Aventura", "Ficção"],
      disponiveis: 14,
      nota: 4.8,
      descricao: "Percy Jackson descobre ser um semideus, filho de Poseidon, e precisa cruzar os Estados Unidos para recuperar o raio-mestre de Zeus e evitar uma guerra entre os deuses do Olimpo."
    },
    {
      titulo: "Alice no País das Maravilhas",
      capa: "https://darkside.vtexassets.com/arquivos/ids/198443/239-alice-classic-edition.png?v=638742941929700000",
      autor: "Lewis Carroll",
      categorias: ["Fantasia", "Ficção", "Clássico"],
      disponiveis: 16,
      nota: 4.7,
      descricao: "Ao seguir um Coelho Branco apressado, Alice cai em uma toca e entra em um universo surreal repleto de enigmas, criaturas excêntricas e a temida Rainha de Copas."
    },
    {
      titulo: "A Bússola de Ouro",
      capa: "https://livrarialoyola.fbitsstatic.net/img/p/a-bussola-de-ouro-216425/411169.jpg?h=800&qs=ignore&v=no-change&w=800",
      autor: "Philip Pullman",
      categorias: ["Fantasia", "Ficção", "Aventura"],
      disponiveis: 8,
      nota: 4.6,
      descricao: "Em um mundo paralelo onde as almas humanas assumem a forma de animais companheiros, a jovem Lyra Belacqua viaja até o extremo Norte para resgatar crianças desaparecidas."
    },
    {
      titulo: "A Máquina do Tempo",
      capa: "https://images.tcdn.com.br/img/img_prod/850317/maquina_do_tempo_a_via_leitura_4155_1_2fe9ea0c5ecdd33e592056641692291f.jpg",
      autor: "H.G. Wells",
      categorias: ["Ficção científica", "Aventura"],
      disponiveis: 10,
      nota: 4.5,
      descricao: "Um inventor vitoriano constrói um dispositivo capaz de viajar pela quarta dimensão e avança milhares de anos no futuro, encontrando a humanidade dividida entre os pacíficos Eloi e os subterrâneos Morlocks."
    },
    {
      titulo: "Duna",
      capa: "https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg",
      autor: "Frank Herbert",
      categorias: ["Ficção científica", "Aventura"],
      disponiveis: 5,
      nota: 4.9,
      descricao: "No planeta desértico Arrakis, única fonte da valiosa especiaria melange, o jovem Paul Atreides enfrenta traições políticas e assume seu destino entre os misteriosos Fremen."
    },
    {
      titulo: "Jogos Vorazes",
      capa: "https://covers.openlibrary.org/b/isbn/9780439023481-L.jpg",
      autor: "Suzanne Collins",
      categorias: ["Ficção científica", "Aventura", "Distopia"],
      disponiveis: 11,
      nota: 4.8,
      descricao: "Em Panem, Katniss Everdeen se oferece no lugar da irmã mais nova para participar dos Jogos Vorazes, uma competição televisionada onde apenas um tributo pode sobreviver."
    },
    {
      titulo: "Fahrenheit 451",
      capa: "https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg",
      autor: "Ray Bradbury",
      categorias: ["Ficção científica", "Distopia"],
      disponiveis: 9,
      nota: 4.7,
      descricao: "Em uma sociedade futura onde os livros são proibidos e incinerados pelos bombeiros, Guy Montag começa a questionar seu trabalho e a buscar o conhecimento proibido."
    },
    {
      titulo: "Assassinato no Expresso do Oriente",
      capa: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mh7u5o4gq6mf09",
      autor: "Agatha Christie",
      categorias: ["Suspense", "Mistério"],
      disponiveis: 12,
      nota: 4.8,
      descricao: "Quando uma nevasca paralisa o luxuoso trem Expresso do Oriente e um passageiro é encontrado morto em sua cabine, o detetive Hercule Poirot precisa descobrir qual dos viajantes é o assassino."
    },
    {
      titulo: "Manual de Assassinato para Boas Garotas",
      capa: "https://livrariascuritiba.vteximg.com.br/arquivos/ids/2026049-1000-1000/LV486173.jpg?v=638749585636170000",
      autor: "Holly Jackson",
      categorias: ["Suspense", "Mistério"],
      disponiveis: 7,
      nota: 4.8,
      descricao: "Cinco anos após um crime que abalou sua cidade, a estudante Pippa Fitz-Amobi decide reabrir o caso como projeto escolar e descobre que o verdadeiro culpado ainda está à solta."
    },
    {
      titulo: "O Cão dos Baskerville",
      capa: "https://images.tcdn.com.br/img/img_prod/1170935/o_cao_dos_baskerville_ed_bolso_luxo_28273_1_cc73ef931f6afc56b9731f50715f087f.jpg",
      autor: "Arthur Conan Doyle",
      categorias: ["Suspense", "Mistério", "Clássico"],
      disponiveis: 10,
      nota: 4.7,
      descricao: "Sherlock Holmes e o Dr. Watson investigam uma antiga maldição familiar e uma criatura fantasmagórica que assombra os pântanos de Devonshire."
    },
    {
      titulo: "Um de Nós Está Mentindo",
      capa: "https://livrariascuritiba.vteximg.com.br/arquivos/ids/955065-1000-1000/LV425075.jpg?v=638762572996570000",
      autor: "Karen M. McManus",
      categorias: ["Suspense", "Mistério"],
      disponiveis: 8,
      nota: 4.6,
      descricao: "Cinco alunos entram em uma sala de detenção no colégio Bayview, mas o criador de um aplicativo de fofocas morre antes do fim da aula, tornando os outros quatro suspeitos."
    },
    {
      titulo: "Garota Exemplar",
      capa: "https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg",
      autor: "Gillian Flynn",
      categorias: ["Suspense", "Mistério", "Drama"],
      disponiveis: 6,
      nota: 4.7,
      descricao: "No dia de seu quinto aniversário de casamento, Amy Dunne desaparece sem deixar vestígios, e cada pista encontrada pela polícia aponta para seu marido, Nick."
    },
    {
      titulo: "A Paciente Silenciosa",
      capa: "https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg",
      autor: "Alex Michaelides",
      categorias: ["Suspense", "Mistério"],
      disponiveis: 5,
      nota: 4.9,
      descricao: "Alicia Berenson atira cinco vezes no rosto do marido e nunca mais pronuncia uma única palavra. Anos depois, um psicoterapeuta forense tenta desvendar o motivo de seu silêncio."
    },
    {
      titulo: "O Código Da Vinci",
      capa: "https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg",
      autor: "Dan Brown",
      categorias: ["Suspense", "Mistério", "Aventura"],
      disponiveis: 13,
      nota: 4.6,
      descricao: "Um assassinato dentro do Museu do Louvre coloca o simbologista Robert Langdon na trilha de enigmas ocultos nas obras de Leonardo da Vinci e de uma sociedade secreta milenar."
    },
  ];
  //---------------------------------------------------------------------------------------------------------------------------------------

  // Cada livro usa o mesmo identificador na home, no acervo, nas notificações e nos empréstimos.
  const prefixoLivro = "bookrooms_livro:";
  const usuarioAtual = JSON.parse(localStorage.getItem("bookrooms_usuario") || "null"); // guarda o usuário está logado ou não
  const professor = usuarioAtual?.perfil === "professor"; // armazena se é um professor ou não  
  const emailAtual = (usuarioAtual?.email || "").trim().toLowerCase(); // guarda o email do usuário que está conectado

  // O Map permite encontrar o livro pelo ID mesmo depois de mudar o título.
  const livros = new Map();

  function incluirLivro(id, dados) {
    const livro = { comentarios: [], emprestimos: [], ...dados, id }; // cria o livro com suas propriedades, incluindo o ID, comentarios e empréstimos
    livro.disponiveis = Number(livro.disponiveis); // garante que a quantidade de livros disponíveis seja um número
    livros.set(id, livro);  // adiciona o livro ao Map, usando o ID como chave
  }

    // atualização de livros

  // passa por todos os livros do catálogo inicial e os adiciona ao Map, usando o título em minúsculas como ID
  for (const dados of catalogoInicial) incluirLivro(dados.titulo.toLowerCase(), dados); 
  const cadastrosAntigos = JSON.parse(localStorage.getItem("bookrooms_livros_custom") || "{}"); // busca em livros alterados
  const idsLivrosSalvos = new Set(Object.keys(cadastrosAntigos)); 
  for (const [id, dados] of Object.entries(cadastrosAntigos)) { // mescla informações antigas com novas
    incluirLivro(id, { ...livros.get(id), ...dados }); 
  }

//---------------------------------------------------------------------

 //adiciona livros 

  for (const chave of Object.keys(localStorage)) { // para cada chave de livro
    if (chave.startsWith(prefixoLivro)) { // se começar com bookrooms_livro:
      const id = chave.slice(prefixoLivro.length); // pega só o nome do livro
      idsLivrosSalvos.add(id); // adiciona o id aos livros salvos
      incluirLivro(id, JSON.parse(localStorage.getItem(chave))); // armazena os livros
    }
  }
  //---------------------------------------------------------------

  function livrosDoAcervo() {
    return Array.from(livros.values()).filter(livro => !livro.excluido); //mostra todos que não foram excluidos
  }

  function urlLivro(id) {
    return pastaBib + "tela-livros.html?id=" + encodeURIComponent(id); // recebe um id, e vai para a URL da tela do livro do id
  }

  // tenta cadastrar um livro-------
  function salvarLivro(livro) {
    try {
      // localStorage guarda texto. JSON.stringify transforma o livro em texto para salvá-lo.
      localStorage.setItem(prefixoLivro + livro.id, JSON.stringify(livro));
      livros.set(livro.id, livro);
      return true;
    } catch {
      alert("Não foi possível salvar. Verifique o espaço do navegador ou use uma imagem menor.");
      return false;
    }
  }

  //=======================
  // alterar livro
  //=============================
  async function alterarLivro(id, alterar, incluirExcluido = false) {
    function atualizar() {
      const registro = localStorage.getItem(prefixoLivro + id);
      const livro = registro ? JSON.parse(registro) : structuredClone(livros.get(id));
      if (!livro || (livro.excluido && !incluirExcluido)) {
        alert("Este livro saiu do acervo.");
        location.reload();
        return false;
      }
      // A ação pode recusar o pedido, por exemplo quando não há exemplares.
      if (alterar(livro) === false) return false;
      return salvarLivro(livro);
    }
    if (navigator.locks) {
      return navigator.locks.request(prefixoLivro + id, atualizar);
    }
    return atualizar();
  }
  //-----------------------------------------------------------------

  function textoBusca(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  // A parte preenchida usa a nota exata e as cores das estrelas já existentes.
  function mostrarEstrelas(area, nota) {
    const valor = Math.max(0, Math.min(5, Number(nota) || 0));
    const legenda = valor.toLocaleString("pt-BR") + " de 5 estrelas";
    area.replaceChildren();
    area.title = legenda;
    area.setAttribute("aria-label", legenda);
    for (let i = 0; i < 5; i++) {
      const estrela = document.createElement("span");
      estrela.className = "estrela-livro";
      estrela.textContent = "★";
      estrela.style.setProperty("--preenchimento", Math.min(100, Math.max(0, (valor - i) * 100)) + "%");
      area.append(estrela);
    }
  }

  // Liga os cartões escritos no HTML ao livro. Apenas cadastros novos precisam de uma cópia.
  function prepararCardsLivros(seletor, destinoNovo) {
    const modelo = document.querySelector(seletor);
    const cards = new Map();
    for (const card of document.querySelectorAll(seletor)) {
      const id = card.dataset.livro;
      cards.set(id, card);
      ligarCard(card, urlLivro(id));
    }
    for (const id of idsLivrosSalvos) {
      const livro = livros.get(id);
      let card = cards.get(id);
      if (livro.excluido) {
        // Retira também a divisória que separava este livro do vizinho.
        const divisoria = card?.nextElementSibling?.matches(".home-biblioteca-linha-divisoria")
          ? card.nextElementSibling : card?.previousElementSibling;
        if (divisoria?.matches(".home-biblioteca-linha-divisoria")) divisoria.remove();
        card?.remove();
        continue;
      }

      const novo = !card;
      if (novo) {
        const lista = destinoNovo(livro);
        card = modelo.cloneNode(true);
        card.dataset.livro = id;
        if (lista.matches(".home-biblioteca-lista-cards") && lista.childElementCount) {
          const divisoria = document.createElement("div");
          divisoria.className = "home-biblioteca-linha-divisoria";
          lista.append(divisoria);
        }
        lista.append(card);
        ligarCard(card, urlLivro(id));
      }
      if (novo || livro.resumo === "" || Object.hasOwn(cadastrosAntigos, id)) {
        card.querySelector("h3").textContent = livro.titulo;
        card.querySelector("p").textContent = livro.resumo || livro.descricao;
        card.querySelector("img").src = livro.capa;
        card.querySelector("img").alt = "Capa de " + livro.titulo;
      }
      mostrarEstrelas(card.querySelector(".home-biblioteca-estrelas, .estrelas-biblioteca"), livro.nota);
    }
  }

  function ligarCard(card, url) {
    card.tabIndex = 0;
    card.setAttribute("role", "link");
    card.onclick = () => location.assign(url);
    card.onkeydown = evento => {
      if (evento.key === "Enter") location.assign(url);
    };
  }

  // Usa o dia local para a reserva não mudar de data por causa do fuso horário.
  function dataLocal(data = new Date()) {
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    return data.getFullYear() + "-" + mes + "-" + dia;
  }

  function dataBR(data) {
    return data.split("-").reverse().join("/");
  }

  // Ao voltar pelo histórico ou trocar de conta em outra aba, refaz a leitura dos dados.
  window.addEventListener("pageshow", evento => {
    if (evento.persisted) location.reload();
  });
  window.addEventListener("storage", evento => {
    if (evento.key === null || evento.key?.startsWith("bookrooms_")) location.reload();
  });

  function novoId() {
    return crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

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

  // As ações administrativas aparecem apenas no perfil de professor.
  const naPastaReserva = window.location.pathname.toLowerCase().includes("/reserva/");
  const pastaBib = naPastaReserva ? "../Biblioteca/" : "";
  const pastaRes = naPastaReserva ? "" : "../Reserva/";
  if (!professor && (naPastaReserva || /\/(cadastro-livro|emprestimos)\.html$/i.test(location.pathname))) {
    location.replace(pastaBib + (emailAtual ? "index.html" : "login.html"));
  }

  const divMenu = document.createElement("div");
  divMenu.id = "aba-menu";
  divMenu.className = "aba-flutuante";
  divMenu.innerHTML = `
    <div class="aba-titulo-verde">Menu <span id="fechar-menu" style="float:right; cursor:pointer; color:#111;">&#8592;</span></div>
    <div class="aba-lista">
      <a href="${pastaBib}index.html">${naPastaReserva ? "Ir para biblioteca" : "Início"}</a>
      <a href="${pastaBib}pesquisa-acervo.html">Acervo</a>
      ${professor ? `
        <a href="${pastaBib}cadastro-livro.html">Cadastrar livro</a>
        <a href="${pastaBib}emprestimos.html">Empréstimos</a>
        <a href="${pastaRes}home.html">${naPastaReserva ? "Salas" : "Ir para agendamentos"}</a>` : ""}
      ${professor && naPastaReserva ? `
        <a href="cadastro-salas.html">Cadastrar sala</a>
        <a href="planilha-de-reservas.html">Agendamentos</a>` : ""}
    </div>`;

  const divNotif = document.createElement("div");
  divNotif.id = "aba-notif";
  divNotif.className = "aba-flutuante";

  // O destino da notificação é sempre o livro que gerou a mensagem.
  function preencherNotificacoes() {
    divNotif.innerHTML = '<div class="aba-titulo-preto">Notificações</div>';
    function adicionar(livro, mensagem, foto) {
      const link = document.createElement("a");
      link.className = "notif-item";
      link.href = urlLivro(livro.id);
      const imagem = document.createElement("img");
      imagem.alt = "";
      imagem.src = foto;
      const texto = document.createElement("span");
      texto.textContent = mensagem;
      link.append(imagem, texto);
      divNotif.append(link);
    }
    for (const livro of livrosDoAcervo()) {
      for (const movimento of livro.emprestimos) {
        if (movimento.email === emailAtual && movimento.situacao !== "Devolvido") {
          adicionar(livro, livro.titulo + " · " + movimento.situacao + ". Devolução: " + dataBR(movimento.devolucao), livro.capa);
        }
      }
      for (const comentario of livro.comentarios) {
        if (comentario.email !== emailAtual) continue;
        for (const [email, voto] of Object.entries(comentario.votos)) {
          if (email !== emailAtual && voto.tipo === "curtir") {
            adicionar(livro, voto.nome + " curtiu seu comentário em " + livro.titulo + ".", pastaBib + "imagens/user_icon.webp");
          }
        }
      }
    }
    // A notificação de disponibilidade acompanha o estoque do livro da capa original.
    const destaque = livros.get("1984");
    if (destaque && !destaque.excluido && destaque.disponiveis > 0) {
      adicionar(destaque, destaque.titulo + " está disponível para reserva.", destaque.capa);
    }
    if (divNotif.childElementCount === 1) divNotif.append("Nenhuma notificação.");
  }

  function usuarioEstaLogado() {
    const usuario = JSON.parse(localStorage.getItem("bookrooms_usuario") || "null");
    return Boolean(usuario && Object.keys(usuario).length > 0);
  }

  const divPerfil = document.createElement("div");
  divPerfil.id = "aba-perfil";
  divPerfil.className = "aba-flutuante";
  divPerfil.innerHTML = `
    <div class="aba-titulo-verde">Conta</div>
    <div class="aba-lista">
      <a href="${pastaBib}login.html" data-sair="sair">&#10140; Sair da Conta</a>
      <a href="${pastaBib}login.html" data-sair="trocar">&#8635; Trocar Conta</a>
      <a href="${pastaBib}pagina-perfil.html">&#128100; Conta</a>
    </div>`;

  function atualizarLinkSair() {
    const logado = usuarioEstaLogado();
    const linkSair = divPerfil.querySelector('[data-sair="sair"]');
    if (!linkSair) return;

    linkSair.href = pastaBib + (logado ? "login.html" : "cadastro.html");
    linkSair.innerHTML = logado ? "&#10140; Sair da Conta" : "&#10140; Cadastrar-se";
  }

  atualizarLinkSair();
  window.addEventListener("storage", atualizarLinkSair);
  window.addEventListener("pageshow", atualizarLinkSair);

  divPerfil.addEventListener("click", evento => {
    const linkSair = evento.target.closest("[data-sair]");
    if (!linkSair) return;

    const logado = usuarioEstaLogado();
    localStorage.removeItem("bookrooms_usuario");

    if (linkSair.dataset.sair === "sair") {
      linkSair.href = pastaBib + (logado ? "login.html" : "cadastro.html");
    }
  });
  document.body.append(divMenu, divNotif, divPerfil);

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
    const btnMenuClicado = e.target.closest('[title="Menu"], .home-biblioteca-botao-menu, .menu-lateral');
    if (e.target.closest('button[title="Ajuda"]')) location.assign("suporte.html");

    if (e.target.id === "fechar-menu") {
      divMenu.classList.remove("mostrar");
    } else if (btnMenuClicado) {
      abrirAba(divMenu, e, btnMenuClicado);
    } else if (e.target.closest('img[alt="Notificações"], button[title="Notificações"], .btn-notificacao')) {
      preencherNotificacoes();
      abrirAba(divNotif, e);
    } else if (e.target.closest('[title="Perfil"], img[alt="Perfil"]')) {
      abrirAba(divPerfil, e);
    } else if (!e.target.closest(".aba-flutuante")) {
      divMenu.classList.remove("mostrar");
      divNotif.classList.remove("mostrar");
      divPerfil.classList.remove("mostrar");
    }
  });

  // 4. PESQUISA -> REDIRECIONA PARA pesquisa-acervo.html AO APERTAR ENTER
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.matches("[data-busca-livros]")) {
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
        if (inputReanexado) inputReanexado.replaceWith(inputArquivo);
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

      if (!professor) return;
      const campos = formCadastroLivro.elements;
      const novoLivro = {
        id: novoId(),
        comentarios: [],
        emprestimos: [],
        titulo: campos["nome-livro"].value.trim() || "Novo Livro",
        autor: campos["nome-autor"].value.trim() || "Autor Desconhecido",
        categorias: generosSelecionadosCadastro.length ? generosSelecionadosCadastro : ["Geral"],
        descricao: campos.descricao.value.trim() || "Sem descrição informada.",
        capa: imagemCapaCadastrada || "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg",
        disponiveis: 10,
        nota: Number(campos.nota.value)
      };

      if (!salvarLivro(novoLivro)) return;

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
  const popUpConfirmacao = document.getElementById("pop-up-confirmacao");

  if (popUpConfirmacao) {
    const tituloPopUp = document.getElementById("titulo-pop-up");
    const mensagemPopUp = document.getElementById("mensagem-pop-up");
    const botaoConfirmar = document.getElementById("confirmar-pop-up");
    const botaoCancelar = document.getElementById("cancelar-pop-up");
    const fecharConfirmacao = document.getElementById("fechar-confirmacao");

    let acaoConfirmada = null;

    // Sem uma ação para confirmar, o mesmo pop-up exibe apenas a mensagem e o botão Fechar.
    function abrirPopUp(titulo, mensagem, acao = null) {
      tituloPopUp.textContent = titulo;
      mensagemPopUp.textContent = mensagem;
      botaoCancelar.hidden = !acao;
      botaoConfirmar.textContent = acao ? "Confirmar" : "Fechar";
      acaoConfirmada = acao;
      popUpConfirmacao.hidden = false;
    }

    function fecharPopUpConfirmacao() {
      popUpConfirmacao.hidden = true;
      acaoConfirmada = null;
    }

    botaoConfirmar.addEventListener("click", function () {
      const acao = acaoConfirmada;
      fecharPopUpConfirmacao();
      if (acao) acao();
    });

    botaoCancelar.addEventListener("click", fecharPopUpConfirmacao);
    fecharConfirmacao.addEventListener("click", fecharPopUpConfirmacao);

    popUpConfirmacao.addEventListener("click", function (evento) {
      if (evento.target === popUpConfirmacao) {
        fecharPopUpConfirmacao();
      }
    });

    // 3. POP-UP DE EXCLUIR LIVRO
    const botaoExcluir = document.getElementById("botao-excluir");
    if (botaoExcluir) {
      botaoExcluir.addEventListener("click", function () {
        abrirPopUp(
          "Excluir livro",
          "Tem certeza de que deseja excluir este livro?",
          async function () {
            if (professor && await alterarLivro(idLivro, livro => { livro.excluido = true; })) {
              location.replace("pesquisa-acervo.html");
            }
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
        const livro = livros.get(idLivro);
        campoTitulo.value = livro.titulo;
        campoAutor.value = livro.autor;
        campoDescricao.value = livro.descricao;
        campoDisponibilidade.value = livro.disponiveis;
        categoriasEscolhidas = [...livro.categorias];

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
      formEdicao.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        const novoTitulo = campoTitulo.value.trim();
        const novoAutor = campoAutor.value.trim();
        const novaDescricao = campoDescricao.value.trim();
        const novaDisponibilidade = campoDisponibilidade.value;

        if (categoriasEscolhidas.length === 0) {
          abrirPopUp(
            "Atenção",
            "Selecione pelo menos uma categoria para o livro."
          );
          return;
        }

        if (!professor || !novoTitulo || !novoAutor || !novaDescricao) return;
        const salvo = await alterarLivro(idLivro, livro => {
          Object.assign(livro, { titulo: novoTitulo, autor: novoAutor, descricao: novaDescricao,
            resumo: "", categorias: categoriasEscolhidas, disponiveis: Number(novaDisponibilidade) });
        });
        if (!salvo) return;
        location.reload();
      });
    }


  // O ID na URL permite reabrir o mesmo livro mesmo depois de trocar seu título.
  const parametrosLivro = new URLSearchParams(location.search);
  const anterior = JSON.parse(localStorage.getItem("bookrooms_livro_selecionado") || "null");
  const idAnterior = anterior?.titulo?.toLowerCase();
  const idLivro = parametrosLivro.get("id") || (livros.has(idAnterior) ? idAnterior : livrosDoAcervo()[0]?.id);
  const livroAberto = livros.get(idLivro);

  if (!livroAberto || livroAberto.excluido) {
    location.replace("pesquisa-acervo.html");
  } else {
    // Fixa o endereço também para quem chegou pelo link antigo, sem ID.
    if (!parametrosLivro.has("id")) history.replaceState(null, "", urlLivro(idLivro));
    document.title = livroAberto.titulo + " - BookRoons";
    document.querySelector("#titulo-livro").textContent = livroAberto.titulo;
    document.querySelector("#autor-livro").textContent = livroAberto.autor;
    document.querySelector(".descricao p").textContent = livroAberto.descricao;
    document.querySelector("#disponibilidade-livro").textContent = livroAberto.disponiveis;
    const capa = document.querySelector(".capa-livro");
    capa.src = livroAberto.capa;
    capa.alt = "Capa de " + livroAberto.titulo;
    const categorias = document.querySelector("#categorias-livro");
    categorias.replaceChildren();
    for (const nome of livroAberto.categorias) {
      const tag = document.createElement("span");
      tag.textContent = nome;
      categorias.append(tag);
    }
    const avaliacao = document.querySelector(".avaliacao");
    mostrarEstrelas(avaliacao, livroAberto.nota);
    avaliacao.append(" " + Number(livroAberto.nota).toFixed(1).replace(".", ","));
    document.querySelector(".botoes-edicao").hidden = !professor;

    // Depois do login, o leitor volta ao livro em que estava.
    function leitorIdentificado() {
      if (emailAtual) return true;
      sessionStorage.setItem("bookrooms_voltar_livro", idLivro);
      location.assign("login.html");
      return false;
    }

    // ========================================
  // SISTEMA DE LIVROS FAVORITOS
  // ========================================

  // Cria uma chave exclusiva para cada usuário.
  const chaveFavoritos = "bookrooms_favoritos:" + encodeURIComponent(emailAtual);

  // Recupera os favoritos salvos.
  function obterFavoritos() {
      return JSON.parse(localStorage.getItem(chaveFavoritos) || "[]");
  }

  // Atualiza o texto do botão.
  function atualizarBotaoFavorito() {
      const botao = document.querySelector("#botao-favorito");
      if (!botao) return;

      const imagem = botao.querySelector("img");
      const favoritos = obterFavoritos();
      const favoritado = favoritos.includes(idLivro);

      if (favoritado) {
          imagem.style.backgroundColor = "rgba(255, 255, 0, 0.51)";
          imagem.style.borderRadius = "5px";
          imagem.alt = "Remover dos favoritos";
      } else {
          imagem.style.backgroundColor = "transparent";
          imagem.alt = "Adicionar aos favoritos";
      }
  }

  // Ação do botão.
  const botaoFavorito = document.querySelector("#botao-favorito");

  if (botaoFavorito) {

      atualizarBotaoFavorito();

      botaoFavorito.onclick = () => {

          // Verifica se existe um usuário conectado.
          if (!leitorIdentificado()) return;

          let favoritos = obterFavoritos();

          if (favoritos.includes(idLivro)) {

              // Remove o livro dos favoritos.
              favoritos = favoritos.filter(id => id !== idLivro);

          } else {

              // Adiciona o livro aos favoritos.
              favoritos.push(idLivro);

          }

          // Salva a lista atualizada.
          localStorage.setItem(chaveFavoritos, JSON.stringify(favoritos));

          // Atualiza o botão.
          atualizarBotaoFavorito();

      };
  }
  //------------------------------------------------------------------------------------------------------------------

    // Um grupo de rádios por comentário e um voto por leitor.
    const caixaComentarios = document.querySelector(".area-comentarios");
    const modeloComentario = caixaComentarios.querySelector(".comentario").cloneNode(true);
    modeloComentario.querySelector(".estrelas").remove();
    function mostrarComentarios() {
      caixaComentarios.querySelectorAll(".comentario").forEach(card => card.remove());
      for (const comentario of livros.get(idLivro).comentarios) {
        const card = modeloComentario.cloneNode(true);
        card.querySelector("strong").textContent = comentario.nome;
        card.querySelector(".avatar").textContent = comentario.nome.charAt(0).toUpperCase();
        card.querySelector("p").textContent = comentario.texto;
        for (const radio of card.querySelectorAll("input")) {
          radio.name = "voto-" + comentario.id;
          radio.checked = comentario.votos[emailAtual]?.tipo === radio.value;
          radio.nextElementSibling.textContent = Object.values(comentario.votos).filter(v => v.tipo === radio.value).length;
          radio.onchange = async () => {
            if (!leitorIdentificado()) return;
            await alterarLivro(idLivro, livro => {
              const atual = livro.comentarios.find(c => c.id === comentario.id);
              atual.votos[emailAtual] = { tipo: radio.value, nome: usuarioAtual.nome };
            });
            mostrarComentarios();
          };
        }
        caixaComentarios.append(card);
      }
    }
    mostrarComentarios();
    document.querySelector("#botao-comentar").onclick = async () => {
      const campo = document.querySelector("#campo-comentario");
      const texto = campo.value.trim();
      if (!texto) { campo.focus(); return; }
      if (!leitorIdentificado()) return;
      if (await alterarLivro(idLivro, livro => {
        livro.comentarios.unshift({ id: novoId(), nome: usuarioAtual.nome, email: emailAtual, texto, votos: {} });
      })) {
        campo.value = "";
        mostrarComentarios();
      }
    };

    // Reserva e renovação usam o prazo selecionado e mostram a data antes da confirmação.
    const modal = document.querySelector("#modal-emprestimo");
    const formPrazo = modal.querySelector("form");
    const dataReserva = formPrazo.elements.data;
    const visor = modal.querySelector("output");
    const avisoPrazo = modal.querySelector("[role=status]");
    let renovando = false;
    let origem = null;

    function emprestimoAtual(livro) {
      for (const emprestimo of livro.emprestimos) {
        if (emprestimo.email === emailAtual && emprestimo.situacao !== "Devolvido") {
          return emprestimo;
        }
      }
      return null;
    }
  //botões imprestimo de livro-----

            function atualizarBotoesEmprestimo() {
      const botaoReservar = document.querySelector("#botao-reservar");
      const botaoRenovar = document.querySelector("#botao-renovar");
      const mensagem = document.querySelector("#status-emprestimo");

      const emprestimo = emprestimoAtual(livros.get(idLivro));

      botaoReservar.hidden = !!emprestimo;
      botaoRenovar.hidden = emprestimo?.situacao !== "Retirado";

      if (mensagem) {
          mensagem.hidden = true;

          if (emprestimo?.situacao === "Reservado") {
              mensagem.textContent = "Você já reservou este livro. Aguarde a retirada.";
              mensagem.hidden = false;
          }
      }
  }

  atualizarBotoesEmprestimo();

  //------------------------------------

    function calcularDevolucao(livro) {
      const prazo = Number(formPrazo.elements.prazo.value);
      let inicio = dataReserva.value;
      if (renovando) {
        // Soma os dias ao prazo atual. Se ele já venceu, conta a partir de hoje.
        inicio = dataLocal();
        const emprestimo = emprestimoAtual(livro);
        if (emprestimo && emprestimo.devolucao > inicio) inicio = emprestimo.devolucao;
      }
      if (!inicio || !prazo) return "";
      const data = new Date(inicio + "T12:00:00");
      data.setDate(data.getDate() + prazo);
      return dataLocal(data);
    }
    function abrirPrazo(renovar) {
      renovando = renovar;
      origem = document.querySelector(renovar ? "#botao-renovar" : "#botao-reservar");
      formPrazo.reset();
      dataReserva.min = dataLocal();
      dataReserva.value = dataLocal();
      dataReserva.disabled = renovar;
      dataReserva.closest("label").hidden = renovar;
      modal.querySelector("h2").textContent = renovar ? "Renovar livro" : "Reservar livro";
      modal.querySelector("[type=submit]").textContent = renovar ? "Concluir renovação" : "Concluir reserva";
      visor.textContent = "—";
      avisoPrazo.textContent = "";
      modal.classList.add("mostrar");
      (renovar ? formPrazo.elements.prazo[0] : dataReserva).focus();
    }
    function fecharPrazo() {
      modal.classList.remove("mostrar");
      origem?.focus();
    }
    document.querySelector("#botao-reservar").onclick = () => abrirPrazo(false);
    document.querySelector("#botao-renovar").onclick = () => abrirPrazo(true);
    modal.querySelector("[aria-label=Fechar]").onclick = fecharPrazo;
    modal.onclick = evento => { if (evento.target === modal) fecharPrazo(); };
    modal.onkeydown = evento => { if (evento.key === "Escape") fecharPrazo(); };
    formPrazo.oninput = () => {
      const data = calcularDevolucao(livros.get(idLivro));
      visor.textContent = data ? dataBR(data) : "—";
    };
    function registrarReserva(livro) {
      if (emprestimoAtual(livro)) {
        avisoPrazo.textContent = "Você já tem uma reserva ou empréstimo deste livro.";
        return false;
      }
      if (livro.disponiveis < 1) {
        avisoPrazo.textContent = "Nenhum exemplar disponível.";
        return false;
      }

      const reserva = {
        id: novoId(),
        email: emailAtual,
        nome: usuarioAtual.nome,
        reserva: dataReserva.value,
        devolucao: calcularDevolucao(livro),
        situacao: "Reservado"
      };
      livro.emprestimos.push(reserva);
      livro.disponiveis--;
      return true;
    }

    function registrarRenovacao(livro) {
      const emprestimo = emprestimoAtual(livro);
      if (!emprestimo || emprestimo.situacao !== "Retirado") {
        avisoPrazo.textContent = "Você precisa ter retirado este livro para renová-lo.";
        return false;
      }
      emprestimo.devolucao = calcularDevolucao(livro);
      return true;
    }

    formPrazo.onsubmit = async evento => {
      evento.preventDefault();
      if (!leitorIdentificado()) return;
      const acao = renovando ? registrarRenovacao : registrarReserva;
      const salvo = await alterarLivro(idLivro, acao);
      if (!salvo) return;

      const livro = livros.get(idLivro);
      const devolucao = emprestimoAtual(livro).devolucao;
      fecharPrazo();
      document.querySelector("#disponibilidade-livro").textContent = livro.disponiveis;
      atualizarBotoesEmprestimo();
      abrirPopUp(renovando ? "Renovação concluída" : "Reserva concluída", "Data de devolução: " + dataBR(devolucao));
    };
    if (parametrosLivro.get("acao") === "renovar") abrirPrazo(true);
  }
  }

  // Salas já apresentadas na home de agendamentos.
  const salasIniciais = [
    {
      id: "informática",
      nome: "Informática",
      foto: "https://media.istockphoto.com/id/1495883682/pt/foto/modern-classroom-with-computer-monitors-situated-on-desks.jpg?s=612x612&w=0&k=20&c=V9fCL6UlhFp1SJ0OKr6DHv7Le9R2uClwSR-PdBAh6UQ=",
      capacidade: 23,
      descricao: "Possui ferramentas para utensílio manual como...",
      equipamentos: [],
      agenda: {}
    },
    {
      id: "maker",
      nome: "Maker",
      foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAPd1G8WYwpr8jyjDmsPbHD-Qia8m1wGzhNfoS2E-h4YaFJxLaJR-qehCd&s=10",
      capacidade: 29,
      descricao: "Possui ferramentas para utensílio manual como...",
      equipamentos: [],
      agenda: {}
    },
    {
      id: "laboratório",
      nome: "laboratório",
      foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNoXAUqQhegkVP1MwVUVhLfWvVpSH0PqgfJB6GG12AJw&s=10",
      capacidade: 35,
      descricao: "Possui ferramentas para utensílio manual como...",
      equipamentos: [],
      agenda: {}
    },
    {
      id: "auditório",
      nome: "Auditório",
      foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6i9pH1HJ7or742HiOtfDkFwykuwDhu-M00UG8YscR4FEZbM3r6UEqXCTI&s=10",
      capacidade: 35,
      descricao: "Possui ferramentas para utensílio manual como...",
      equipamentos: [],
      agenda: {}
    },
  ];

  // Cadastro, lista, detalhe e planilha consultam o mesmo registro de cada sala.
  function listarSalas() {
    const salas = new Map(salasIniciais.map(sala => [sala.id, sala]));
    for (const chave of Object.keys(localStorage)) {
      if (chave.startsWith("bookrooms_sala:")) {
        const sala = JSON.parse(localStorage.getItem(chave));
        salas.set(sala.id, sala);
      }
    }
    return Array.from(salas.values()).filter(sala => !sala.excluida);
  }

  const parametrosSala = new URLSearchParams(location.search);
  // Lê só a sala solicitada, incluindo alterações feitas em outra aba.
  function lerSala(id) {
    const salvo = localStorage.getItem("bookrooms_sala:" + id);
    if (salvo) return JSON.parse(salvo);
    return structuredClone(salasIniciais.find(sala => sala.id === id));
  }

  function salaSelecionada() {
    const sala = lerSala(parametrosSala.get("sala"));
    return sala?.excluida ? null : sala;
  }

  async function salvarSala(id, alterar) {
    if (!professor) return false;
    const chave = "bookrooms_sala:" + id;
    function salvar() {
      const sala = lerSala(id) || { id, agenda: {} };
      if (sala.excluida || alterar(sala) === false) return false;
      try {
        localStorage.setItem(chave, JSON.stringify(sala));
        return true;
      } catch {
        alert("Não foi possível salvar a sala. Verifique o espaço do navegador ou use uma foto menor.");
        return false;
      }
    }
    return navigator.locks ? navigator.locks.request(chave, salvar) : salvar();
  }

  function lerFoto(arquivo) {
    return new Promise((resolve, reject) => {
      const leitor = new FileReader();
      leitor.onload = () => resolve(leitor.result);
      leitor.onerror = reject;
      leitor.readAsDataURL(arquivo);
    });
  }

  //------------------- Tela de Login-----------------------------------------------<>
  //==================================================================================

  document.addEventListener('DOMContentLoaded', () => {
    // A validação de credenciais pertence somente à página de login.
    if (!document.body.classList.contains('login-pagina')) {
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
    const linkRecuperar = document.querySelector('.login-link-recuperar[href="#"]');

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

    // E-mails da equipe autorizados nos perfis de aluno e professor.
    const equipe = [
      { nome: 'Davi', email: 'davi_cereja@estudante.sesisenai.org.br', inicial: 'D', cor: '#1a73e8' },
      { nome: 'Gabriel', email: 'gabriel_de-leao@estudante.sesisenai.org.br', inicial: 'G', cor: '#1a73e8' },
      { nome: 'Gustavo', email: 'gustavo_hr_silva@estudante.sesisenai.org.br', inicial: 'G', cor: '#1a73e8' },
      { nome: 'Samuel', email: 'samuel_f_de-souza@estudante.sesisenai.org.br', inicial: 'S', cor: '#1a73e8' },
    ];

    function ehEmailProfessor(email) {
      return REGEX_EMAIL_PROFESSOR.test(email.trim()) || equipe.some(conta => conta.email === email.trim().toLowerCase());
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
          display: 'flex',
          color: '#d93025',
          fontSize: '11px',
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
          return 'E-mail institucional inválido.';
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
      const id = sessionStorage.getItem("bookrooms_voltar_livro");
      sessionStorage.removeItem("bookrooms_voltar_livro");
      window.location.href = id ? "tela-livros.html?id=" + encodeURIComponent(id) : "index.html";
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
        <div style="background:#fff; width:90%; max-height:90vh; overflow:auto; max-width:380px; border-radius:12px; padding:24px; box-shadow:0 10px 30px rgba(0,0,0,0.25); color:#202124;">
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
        ...equipe,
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
        <div style="background:#fff; width:90%; max-height:90vh; overflow:auto; max-width:380px; border-radius:12px; padding:24px; box-shadow:0 10px 30px rgba(0,0,0,0.25); color:#202124;">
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

  const formSuporte = document.querySelector(".form-suporte");

  if (formSuporte) {
    formSuporte.addEventListener("submit", function (e) {
      e.preventDefault();

      const novaMensagem = {
        nome: document.getElementById("nome-suporte").value.trim(),
        email: document.getElementById("email-suporte").value.trim(),
        telefone: document.getElementById("telefone-suporte").value.trim(),
        assunto: document.getElementById("assunto-suporte").value,
        mensagem: document.getElementById("mensagem-suporte").value.trim(),
        data: new Date().toLocaleString("pt-BR")
      };

      const mensagens = JSON.parse(localStorage.getItem("bookrooms_suporte") || "[]");
      mensagens.push(novaMensagem);
      localStorage.setItem("bookrooms_suporte", JSON.stringify(mensagens));

      formSuporte.reset();

      const popup = document.createElement("div");
      popup.style.cssText =
        "position:fixed;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;";

      popup.innerHTML = `
        <div style="background:#fff;padding:24px;border-radius:12px;max-width:380px;width:90%;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,0.2);">
          <p style="margin:0 0 16px;font-size:16px;color:#222;">Mensagem enviada com sucesso! Nossa equipe entrará em contato em breve.</p>
          <button type="button" id="fechar-popup-suporte" style="padding:8px 20px;border:none;border-radius:8px;background:#222;color:#fff;cursor:pointer;">OK</button>
        </div>
      `;

      document.body.appendChild(popup);

      document.getElementById("fechar-popup-suporte").addEventListener("click", function () {
        popup.remove();
      });
    });
  }
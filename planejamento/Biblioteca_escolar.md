**TEMA:** Biblioteca escolar.



**OQUE O SISTEMA FAZ:** busca e cadastra títulos literários e alugueis de títulos literários.



**COMO DEVE FUNCIONAR**: deve ser capaz de facilitar a busca e aluguel de títulos literários de uma escola. Além de ter a opção de administradores adicionarem, editarem e excluírem títulos.



**QUAIS LIMITES:** o usuário não pode modificar nenhuma informação de nenhum livro se não for um administrador.



**PARA QUEM ESTAMOS CRIANDO:** Para professores e alunos



**------------------------------------------------------------------------------------------------------------------------**

**Regras de negócios:**

Regras de negocios:

**Limites de empréstimos**
**Reserva dos livros**
**Cuidado com o habiente da biblioteca**
**Organização dos livros de acordo com os seus gênero**
**Gestão do uso de guarda-volumes**







**-------------------------------------------------------------------------------------------------------------------------**



**Requisitos Funcionais:**



* Adicionar um livro, editar informações e remover o livro
* Penalidade por atraso de devolução
* Filtro por gênero e autor de livros
* Criar um registro sobre o livro que foi alugado
* Avisos sobre os dias restantes de locação
* Avisos sobre novos livros e livros removidos
* Requisições de livros
* Livros e gibis digitais para leitura online
* Acervo para consulta de livros na biblioteca
* Cadastro de usuários
* Sistema de Login
* Sistema de devolução de livros


**Requisitos Não Funcionais:**



* O sistema deve seguir a LGPD, criptografando informações sensíveis
* Tempo de resposta de menor que 2 segundos
* Compatibilidade com celulares e computadores, garantindo o funcionamento em qualquer local
* Usabilidade, garantir que seja um site fácil de utilizar para todos
* Backup automático 



**Persona_1:**
-----------------------------------------------------------------------------------------------------------------------------
**NOME:** Marcio Messias.

**PROFISSÃO:** Professor de português.

**ATUAIS DIFICULDADES:** Dificuldades para encontrar títulos literários disponíveis na biblioteca da escola para seus alunos.

**OBJETIVO COM O SITE:** Pesquisar acervos de livros para seus alunos e fazer empréstimos de livros para ler em seu tempo livre.

**PLATAFORMA:** Utiliza principalmente o celular.



**PERSONA_2:**
-----------------------------------------------------------------------------------------------------------------------------
**NOME:** Felipe Lemes.

**PROFISSÃO:** Aluno.

**ATUAIS DIFICULDADES:** Dificuldades para encontrar títulos literários disponíveis na biblioteca da escola para ler em seu tempo livre e para usar em seus estudos.

**OBJETIVO COM O SITE:** Pesquisar acervos de livros para seus estudos e fazer empréstimos de livros para ler em seu tempo livre.

**PLATAFORMA:** Utiliza principalmente o celular e as vezes em seu computador pessoal.


**Jornada do Usuário:**
            ________________________________________________________
           |1-usuário pesquisa o site da biblioteca escolar         |
Inicial--->|2-usuário vê o site da biblioteca escolar e entra nele  |
           |3-usuário se depara com a tela de cadastro 		        |
	       |				     :			                        |	
	       |				     :                                  |
	       |				     V                                  |
	       |		 login __________________ cadastro              |
	       | 	  	   |                         |                  |
	       |                                                        |
	       |      o usuário preenche	     usuário cria senha     |
           |     campo de senha e cpf	     e fornece seu cpf      |
           |      efetuando login             efetuando login       |
	       |	  entrando no site	      entrando no site	        |
	            ¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨
          _______________________________________________________________________
Site---> |4-usuário entra no menu principal do site e procura a opção de pesquisa|
	     |5-usuário entra na interface do livro e verifica se pode alugar o livro|
	     |6-usuário aluga o livro						 |
	     ¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨



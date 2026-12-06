# Tripleten web_project_around_pt

# Around The U.S.

## Descrição do projeto

Around The U.S. é uma página web interativa em que o usuário pode explorar cartões com imagens de diferentes lugares e gerenciar seu perfil.

O usuário pode:

- editar o nome e a descrição do perfil;
- alterar a foto do perfil;
- adicionar cartões com título e link de imagem;
- curtir e descurtir cartões;
- excluir cartões;
- visualizar imagens ampliadas.

Os dados do perfil e dos cartões são carregados e atualizados por meio de uma API. As ações de criação, edição e exclusão enviam requisições ao servidor, e os formulários exibem o estado “Salvando...” enquanto a operação está em andamento.

## Organização do código

O projeto utiliza Programação Orientada a Objetos (POO) e módulos JavaScript, com classes de responsabilidades específicas:

- **Api:** centraliza as requisições ao servidor e o tratamento das respostas;
- **Card:** responsável pela criação dos cartões, configuração de seus elementos e gerenciamento dos eventos de curtida, exclusão e visualização das imagens.
- **FormValidator:** responsável pela validação dos formulários, exibição de mensagens de erro e controle do estado dos botões de envio.
- **UserInfo:** responsável por obter e atualizar as informações do perfil.
- **Section:** responsável pela renderização dos elementos e sua inserção no contêiner da página.
- **Popup:** classe principal responsável pela abertura e pelo fechamento dos pop-ups, incluindo o fechamento pela tecla Escape e pelo clique no overlay.
- **PopupWithImage:** responsável pela exibição de imagens ampliadas e suas respectivas legendas.
- **PopupWithForm:** responsável pelo gerenciamento dos formulários dentro dos pop-ups e pelo envio dos dados por meio de callbacks.

## Tecnologias e técnicas utilizadas

- HTML5 para estruturação da página;
- CSS3 para estilização;
- JavaScript ES6 para adicionar interatividade e organizar o código;
- Programação Orientada a Objetos (POO) com classes, herança e métodos;
- Módulos JavaScript (`import` e `export`) para separar e organizar o código;
- API e requisições HTTP com (`fetch`) e Promises;
- Metodologia BEM para organização das classes CSS;
- Flexbox e Grid Layout para alinhamento e organização dos elementos;
- Media queries para criar um layout responsivo;
- Figma como referência para implementação do design;
- Manipulação do DOM e gerenciamento de eventos;
- Template HTML e clonagem de elementos para criação dinâmica dos cartões;
- Validação de formulários utilizando a API de validação HTML5 (`ValidityState`);
- Git e GitHub para versionamento do código.

## GitHub Pages

Link do projeto: [Around The U.S.](https://smanuelareif.github.io/web_project_around_pt/)

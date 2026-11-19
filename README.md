# Tripleten web_project_around_pt

# Around The U.S.

## Descrição do projeto

Este projeto consiste em uma página web interativa que apresenta cartões com imagens de diferentes lugares. O usuário pode editar o nome e a descrição do perfil, adicionar novos cartões informando um nome e um link de imagem, curtir e excluir cartões e visualizar as imagens em tamanho ampliado.

Nesta etapa do projeto, o código foi refatorado utilizando Programação Orientada a Objetos (POO) e módulos JavaScript. Foram criadas classes com responsabilidades específicas:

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

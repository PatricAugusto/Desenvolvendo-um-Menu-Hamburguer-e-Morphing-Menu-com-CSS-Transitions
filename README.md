# Menu Hamburguer e Morphing com CSS Transitions

Este é um projeto simples e elegante que demonstra a criação de um menu de navegação responsivo do tipo "hambúrguer" com animações fluidas. O ícone de hambúrguer se transforma em um "X" quando clicado, e o menu desliza suavemente para a tela.

O projeto utiliza tecnologias web fundamentais para alcançar a interatividade e o design.

## Tecnologias Utilizadas

* **HTML5:** Para a estrutura semântica da página.
* **CSS3:** Para a estilização e as animações de transição (`CSS Transitions`).
* **JavaScript (ES6+):** Para controlar a interatividade e alternar classes CSS.

## Funcionalidades

* **Menu de Navegação:** Oculto por padrão, desliza da lateral esquerda para a tela.
* **Ícone de Hambúrguer:** Transforma-se em um "X" quando o menu é aberto, criando um efeito visual de "morphing".
* **Design Responsivo:** A solução é ideal para dispositivos móveis, onde o espaço de tela é limitado.

## Como Executar o Projeto

Siga estes passos simples para visualizar e interagir com o projeto:

1.  **Clone ou Baixe o Repositório:** Obtenha os arquivos deste projeto para a sua máquina.
2.  **Estrutura de Arquivos:** Certifique-se de que os seguintes arquivos estão na mesma pasta:
    * `index.html`
    * `style.css`
    * `script.js`
3.  **Abra o `index.html`:** Simplesmente abra o arquivo `index.html` no seu navegador de preferência (como Google Chrome, Firefox ou Edge).

## Estrutura do Código

### HTML (`index.html`)

O arquivo HTML define a estrutura básica da página. Contém um `<header>` com o ícone de hambúrguer (composto por três `divs` com a classe `.line`) e uma `<nav>` para o menu de navegação. As classes são essenciais para o CSS e o JavaScript.

### CSS (`style.css`)

O CSS é a parte mais importante deste projeto, responsável pelas animações. Ele define:
* O estado inicial do menu (`left: -100%`) e a transição (`transition: left 0.4s ease-in-out;`).
* O estado inicial de cada linha do ícone e a transição (`transition: transform 0.4s ease-in-out, opacity 0.4s ease-in-out;`).
* As classes `.active` que, quando adicionadas pelo JavaScript, mudam a posição do menu e a transformação do ícone.

### JavaScript (`script.js`)

O código JavaScript é conciso e tem um único propósito:
* Capturar o clique no ícone de hambúrguer.
* Alternar a classe `.active` no ícone e no menu (`element.classList.toggle('active');`), acionando as animações definidas no CSS.

---
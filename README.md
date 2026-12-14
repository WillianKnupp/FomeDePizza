# 🍕 FomeDePizza

Site responsivo para uma pizzaria fictícia, desenvolvido com HTML, CSS e JavaScript. O projeto simula a experiência de navegação por um cardápio digital e permite montar pedidos de forma interativa.

## 📌 Sobre o projeto

O FomeDePizza foi desenvolvido com o objetivo de criar uma interface intuitiva e funcional para uma pizzaria, proporcionando uma experiência simples ao usuário na escolha de sabores e montagem de pedidos.

O projeto conta com um cardápio interativo, carrinho de compras e formulário para revisão dos pedidos.

## 🚀 Funcionalidades

- **Cardápio interativo:** exibição dos sabores de pizza disponíveis.
- **Busca de produtos:** pesquisa por nome ou ingredientes.
- **Carrinho de compras:** adição e remoção de pizzas.
- **Controle de quantidades:** permite aumentar ou diminuir os itens.
- **Cálculo automático:** atualização do subtotal e quantidade de produtos.
- **Armazenamento local:** mantém os itens do carrinho utilizando LocalStorage.
- **Formulário de pedidos:** coleta nome, endereço, forma de recebimento, pagamento e observações.
- **Integração com WhatsApp:** prepara o pedido para envio pelo WhatsApp após a configuração do número da pizzaria.
- **Layout responsivo:** adaptação para diferentes tamanhos de tela.

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- LocalStorage API

## 📂 Estrutura do projeto

```text
FomeDePizza/
├── index.html
├── styles.css
└── script.js
```

## 💻 Como executar o projeto

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo `index.html` no navegador.

Não é necessário instalar dependências.

## ⚙️ Configuração do WhatsApp

Para habilitar a geração do link de pedido pelo WhatsApp, acesse o arquivo `script.js` e configure a variável `WHATSAPP_PIZZARIA` com o número da pizzaria.

Utilize o código do país, DDD e número, somente com dígitos.

Enquanto não houver um número configurado, o projeto permanece em modo de demonstração, permitindo revisar e copiar o resumo do pedido.

## 📚 Aprendizados

Durante o desenvolvimento, foram trabalhados conceitos de:

- Manipulação do DOM.
- Eventos e interatividade com JavaScript.
- Arrays e objetos.
- Funções e organização de código.
- Persistência de dados com LocalStorage.
- Responsividade com CSS.
- Validação de formulários.
- Controle de versões com Git e GitHub.

## 👨‍💻 Autor

**Willian Knupp**

[GitHub](https://github.com/WillianKnupp)

---

Desenvolvido como projeto de estudo e prática de desenvolvimento web.
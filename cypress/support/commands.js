import { faker } from "@faker-js/faker";

// login com credenciais válidas
Cypress.Commands.add("loginValido", () => {
  cy.visit("/login");
  const user = Cypress.env("user_name");
  const password = Cypress.env("user_password");
  const code = Cypress.env("login_code");

  cy.get('input[name="login_code"]').click().type(code);
  cy.get('input[name="username"]').click().type(user);
  cy.get('input[name="password"]').click().type(password);
  cy.get('button.btn-submit[type="submit"]').click();
});

// login inválido
Cypress.Commands.add("loginInvalido", () => {
  cy.visit("/login");
  cy.get('input[name="login_code"]').click().type("1234");
  cy.get('input[name="username"]').click().type("user2");
  cy.get('input[name="password"]').click().type(`password`);
  cy.get('button.btn-submit[type="submit"]').click();
});

// cadastro de produto com controle de estoque
Cypress.Commands.add("cadastrarProdutoEstoque1", (produto) => {
  cy.visit("/sistema/produto/novo/produto");

  return cy.get("input#code")
    .invoke("val")
    .then((valor) => {
      Cypress.env("codigoProduto", valor);
      cy.log(`Valor armazenado: ${valor}`);

      return cy.get("#name").type(produto.nome)
        .then(() => cy.get("#value").type(produto.preco))
        .then(() => cy.get(":nth-child(2) > .input-group > .input-group-btn > .btn-primary").click())
        .then(() => cy.get("#flg_stock_control").should("have.value", "1"))
        .then(() => cy.get("#btn-save-and-stock").click())
        .then(() => cy.contains("#select2-id_stock-container", "Estoque 1 (TESTE QA 3)"))
        .then(() => cy.get('input[name="product[1][amount]"]').clear().wait(2000).type("{backspace}{backspace}{backspace}{backspace}", { force: true }).type("10,00"))
        .then(() => cy.get('input[name="product[1][cost]"]').clear().type("12,50"))
        .then(() => cy.get("button.btn-green").contains("Salvar").click())
        .then(() => valor);
    });
});

// cadastro de produto sem controle de estoque
Cypress.Commands.add("cadastrarProduto0", (produto) => {
  cy.visit("/sistema/produto/novo/produto");

  return cy.get("input#code")
    .invoke("val")
    .then((valor) => {
      Cypress.env("codigoProduto", valor);
      cy.log(`Valor armazenado: ${valor}`);

      return cy.get("#name").type(produto.nome)
        .then(() => cy.get("#value").type(produto.preco))
        .then(() => cy.get(":nth-child(2) > .input-group > .input-group-btn > .btn-primary").click())
        .then(() => cy.get('select[name="flg_stock_control"]').select("0"))
        .then(() => cy.get("#btn-save-and-stock").click())
        .then(() => cy.contains("#select2-id_stock-container", "Estoque 1 (TESTE QA 3)"))
        .then(() => cy.get('input[name="product[1][amount]"]').clear().wait(2000).type("{backspace}{backspace}{backspace}{backspace}", { force: true }).type("10,00"))
        .then(() => cy.get('input[name="product[1][cost]"]').clear().type("12,50"))
        .then(() => cy.get("button.btn-green").contains("Salvar").click())
        .then(() => valor);
    });
});

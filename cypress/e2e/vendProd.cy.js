import { faker } from "@faker-js/faker";

class VendaPage {
  acessarPagina() {
    cy.visit("/sistema/vendas/nova");
  }

  selecionarProduto(nomeProduto) {
    cy.get(".product-area-select .select2-selection--single").click();
    cy.get(".select2-search__field").type(nomeProduto, { force: true });
    cy.get(".select2-results__option").contains(nomeProduto).click();
    cy.get(".product-area-select .select2-selection__rendered").should("contain", nomeProduto);
  }

  digitarValor(valor) {
    cy.get(".amount-area input.amount").click().wait(2000).type("{backspace}{backspace}{backspace}{backspace}", { force: true }).type(valor);
  }

  confirmarVenda() {
    cy.get("button.btn.btn-lg.btn-green.pull-left").click();
  }
}

class EstoquePage {
  acessarPagina() {
    cy.visit("/sistema/estoque/total/10");
  }

  pesquisarProduto(codigo) {
    cy.get("#pm-search").type(codigo);
    cy.get("#pm-btn-search").click();
  }

  abrirDetalhes() {
    cy.get(".text-center > .fa").click();
  }
}

describe("Test cases - Vendas", () => {
  const produtoComEstoque = {
    nome: faker.commerce.productName(),
    preco: faker.commerce.price(1, 100),
    quantidade: faker.number.int({ min: 1, max: 100 }),
  };

  const produtoSemEstoque = {
    nome: faker.commerce.productName(),
    preco: faker.commerce.price(1, 100),
    quantidade: faker.number.int({ min: 1, max: 100 }),
  };

  const vendaPage = new VendaPage();
  const estoquePage = new EstoquePage();

  beforeEach(() => {
    cy.loginValido();
  });

  it("Realizando venda com estoque ATIVADO", () => {
    cy.cadastrarProdutoEstoque1(produtoComEstoque).then((codigo) => {
      cy.log(`Código armazenado: ${codigo}`);

      vendaPage.acessarPagina();
      vendaPage.selecionarProduto(produtoComEstoque.nome);
      vendaPage.digitarValor("100,00");
      vendaPage.confirmarVenda();

      estoquePage.acessarPagina();
      estoquePage.pesquisarProduto(codigo);
      estoquePage.abrirDetalhes();
    });
  });

  it("Venda de Produto com estoque DESATIVADO", () => {
    cy.cadastrarProduto0(produtoSemEstoque).then((codigo) => {
      cy.log(`Código armazenado: ${codigo}`);

      vendaPage.acessarPagina();
      vendaPage.selecionarProduto(produtoSemEstoque.nome);
      vendaPage.digitarValor("100,00");
      vendaPage.confirmarVenda();

      estoquePage.acessarPagina();
      estoquePage.pesquisarProduto(codigo);
      estoquePage.abrirDetalhes();
    });
  });
      it("Vender uma quantidade maior do que a disponível no estoque - ATIVADO", () => {
    cy.cadastrarProdutoEstoque1(produtoComEstoque).then((codigo) => {
      cy.log(`Código armazenado: ${codigo}`);

      vendaPage.acessarPagina();
      vendaPage.selecionarProduto(produtoComEstoque.nome);
      vendaPage.digitarValor("10.000,00");
      vendaPage.confirmarVenda();

      estoquePage.acessarPagina();
      estoquePage.pesquisarProduto(codigo);
      estoquePage.abrirDetalhes();
});
});
      it("Vender 0 unidades de um produto", () => {
    cy.cadastrarProdutoEstoque1(produtoComEstoque).then((codigo) => {
      cy.log(`Código armazenado: ${codigo}`);

      vendaPage.acessarPagina();
      vendaPage.selecionarProduto(produtoComEstoque.nome);
      vendaPage.digitarValor("000,00");
      vendaPage.confirmarVenda();

      estoquePage.acessarPagina();
      estoquePage.pesquisarProduto(codigo);
      estoquePage.abrirDetalhes();
});
});
});
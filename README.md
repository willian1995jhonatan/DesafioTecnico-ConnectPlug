# Desafio Técnico ConnectPlug
Este repositório contém as minhas respostas e resolução de tarefas para o processo seletivo de Analista de Qualidade.

## Pre-requirements

É necessário ter o Node.js e o npm instalados para executar este projeto.

Nodejs versão `22.17.1` 
NPM versão `10.9.2`
Yarn versão `1.22.22`

## Instalação do projeto de testes Cypress

Clone o reposítório com o comando:
```bash
  git clone https://github.com/willian1995jhonatan/DesafioTecnico-ConnectPlug
  cd DesafioTecnico-ConnectPlug
```
Após acessar a pasta do projeto, Instale as dependências com o comando:

```bash
  npm install
```

## 🚀 Executando os testes

```bash
  npx cypress open
```

Na interface do Cypress:

1. Selecione o navegador desejado.
2. Clique sobre o arquivo `login.cy.js` para iniciar os testes de Login.
3. Clique em "SPECS" para voltar a seleção de arquivo e selecione `cadProd.cy.js` para iniciar os testes de Cadastro de Produto.
4. Clique em "SPECS" para voltar a seleção de arquivo e selecione `vendProd.cy.js` para iniciar os testes de Vendas.

**Evidencias da execução estão disponiveis no arquivo enviado "Evidências"**

## Arquitetura

Segue as boas praticas descritas na documentação oficial do Cypress [https://docs.cypress.io/app/core-concepts/best-practices#__docusaurus_skipToContent_fallback](https://docs.cypress.io/app/core-concepts/best-practices#__docusaurus_skipToContent_fallback)

**reuso de funcões com o uso de commands**
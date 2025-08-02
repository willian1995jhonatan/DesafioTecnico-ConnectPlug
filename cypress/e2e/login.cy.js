  describe("Test cases - Login", () => {
  
  it('Logando com um usuário válido', () => {
    cy.loginValido()
    cy.visit('/sistema')
  })

   it('Logando com um usuário Invalido', () => {
    cy.loginInvalido()
    cy.get('.card-notification').should(
      'contain.text', 
      'Código de empresa, usuário ou senha inválidos.')
  })
  });
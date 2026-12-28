describe('Intercept API Test', () => {
  it('waits for GET comment API after clicking button', () => {
    cy.visit('https://example.cypress.io/commands/network-requests')
    cy.intercept('GET', '**/comments/*').as('getComment')
    cy.get('.network-btn').click()
    cy.wait('@getComment').its('response.statusCode').should('eq', 200)
  })

    it('mocks 404 error when updating comment', () => {
    cy.visit('https://example.cypress.io/commands/network-requests')
    cy.intercept('PUT', '**/comments/*', {
      statusCode: 404,
      body: { error: 'Test error 404' }
    }).as('putComment')
    cy.get('.network-put').click()
    cy.wait('@putComment')
    cy.get('.network-put-comment').should('contain', 'Test error 404')
  })

})

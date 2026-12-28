describe('my first test', () => {
    beforeEach('opens the website', () => {
        cy.visit('https://example.cypress.io')
        cy.contains('type').click()
        cy.url().should('include', '/commands/actions')
    });

    it('can type email', () => {
        cy.get('#email1').type('test@example.com')
        cy.get('#email1').should('have.value', 'test@example.com')
    });

    it('check disabled', () => {
        cy.get('.action-disabled').should('be.disabled')
    });

    it('can clear email', () => {
        cy.get('#email1').type('test@example.com')
        cy.get('#email1').clear()
        cy.get('#email1').should('have.value', '')
    });
});
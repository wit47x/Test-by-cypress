describe('UI elemants test', () => {

    it('check checkboxes', () => {
        cy.visit('/checkboxes')
        cy.get('#checkboxes input').first().check().should('be.checked')
        cy.get('#checkboxes input').last().uncheck().should('not.be.checked')
    });

    it('select dropdown', () => {
        cy.visit('/dropdown')
        cy.get('#dropdown').select('Option 1').should('have.value', '1')
        cy.get('#dropdown').select('Option 2').should('have.value', '2')
    });
});
describe('OrangeHRM', { baseUrl: 'https://opensource-demo.orangehrmlive.com' }, () => {
    it('can login and search employee', () => {
        cy.visit('/')
        cy.contains('h5', 'Login').should('be.visible')

        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()

        cy.url().should('include', '/dashboard')
        cy.contains('h6', 'Dashboard').should('be.visible')

        cy.contains('a', 'PIM').click()
        cy.url().should('include', '/pim/viewEmployeeList')
        cy.contains('h6', 'PIM').should('be.visible')

        cy.get('.oxd-select-text').eq(0).click()
        cy.contains('.oxd-select-option', 'Full-Time Permanent', { timeout: 10000 }).click()
        cy.get('button[type="submit"]').click()

        cy.contains('Records Found').should('be.visible')

        cy.get('.oxd-table-body .oxd-table-row').each(($row) => {
            cy.wrap($row).should('contain', 'Full-Time Permanent')
        })
    })
})
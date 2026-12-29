describe('automationexercise', { baseUrl: 'https://automationexercise.com'}, () => {
    it('test pass', () => {
        
        cy.visit('/')
        cy.contains('a', 'Products').should('be.visible')

        cy.contains('a', 'Products').click()
        cy.url().should('include', '/products')
        cy.contains('h2', 'All Products').should('be.visible')

        cy.get('#search_product').type('Tshirt')
        cy.get('#submit_search').click()

        cy.contains('h2', 'Searched Products').should('be.visible')
        cy.get('.productinfo').should('contain', 'Tshirt')

        cy.get('.productinfo').first().contains('a', 'Add to cart').click()
        cy.get('.modal-title').should('contain', 'Added!')
        cy.get('.modal-footer > .btn').should('contain', 'Continue Shopping').click()
        cy.contains('a', 'Cart').click()

        cy.url().should('include', '/view_cart')
        cy.get('.cart_description').should('contain', 'Tshirt')

        cy.get('.cart_price').should('contain', 'Rs. 400')
        cy.get('.cart_quantity').should('contain', '1')
        cy.get('.cart_total').should('contain', 'Rs. 400')

        cy.get('.cart_quantity_delete').click()
        cy.get('.cart_description').should('not.exist')
        cy.contains('h2', 'Cart is empty!').should('be.visible')
    });
});
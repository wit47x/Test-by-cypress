describe('check checkout flow', () => {
    let checkoutData
    beforeEach(() => {
        cy.visit('https://www.saucedemo.com')
        cy.fixture('data-test/checkoutData').then((data) => {
            checkoutData = data
        })
    });

    it('open login page and add product and checkout flow', () => {
        cy.loginSauce(checkoutData.username, checkoutData.password)

        cy.url().should('include', '/inventory.html')
        cy.get('[data-test="title"]').should('contain', 'Products')

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-badge"]').should('contain', '1')

        cy.get('[data-test="shopping-cart-link"]').click()

        cy.url().should('include', '/cart.html')
        cy.get('[data-test="inventory-item-name"]').should('contain', 'Backpack')

        cy.get('[data-test="checkout"]').click()

        cy.url().should('include', '/checkout-step-one.html')
        cy.get('[data-test="title"]').should('contain', 'Checkout: Your Information')

        cy.get('[data-test="firstName"]').type(checkoutData.firstName)
        cy.get('[data-test="lastName"]').type(checkoutData.lastName)
        cy.get('[data-test="postalCode"]').type(checkoutData.postalCode)
        cy.get('[data-test="continue"]').click()

        cy.url().should('include', '/checkout-step-two.html')
        cy.get('[data-test="title"]').should('contain', 'Checkout: Overview')
        cy.get('[data-test="total-label"]').should('contain', '$32.39')

        cy.get('[data-test="finish"]').click()

        cy.url().should('include', '/checkout-complete.html')
        cy.get('[data-test="title"]').should('contain', 'Checkout: Complete!')
        cy.get('[data-test="complete-header"]').should('contain', 'Thank you for your order!')

        cy.get('[data-test="back-to-products"]').click()

        cy.url().should('include', '/inventory.html')
        cy.get('[data-test="title"]').should('contain', 'Products')

        cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
    });

    it('cannot login with locked out user', () => {
        cy.loginSauce(checkoutData.lockedUser, checkoutData.password)

        cy.get('[data-test="error"]').should('contain', 'Sorry, this user has been locked out.')
    });

    it('shows error when checkout info is missing', () => {
        cy.loginSauce(checkoutData.username, checkoutData.password)

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click()

        cy.get('[data-test="continue"]').click()
        cy.get('.error-message-container').should('contain', 'Error: First Name is required')
    });
});
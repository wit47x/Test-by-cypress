describe('login test', () => {
    let loginData
    beforeEach(() => {
        cy.visit('/login')
        cy.url().should('include', '/login')
        cy.fixture('data-test/loginData').then((data) => {
            loginData = data
        })   
    });

    it('login success', () => {
            cy.login(loginData.username, loginData.password)
            cy.url().should('include', '/secure')
            cy.get('#flash').should('contain', 'logged into a secure')  
    });

    it('login failed wrong password', () => {
        cy.login(loginData.username,loginData.wrongPassword)
        cy.url().should('include', '/login')
        cy.get('#flash').should('contain', 'password is invalid')
    });

    it('login failed wrong username', () =>{
        cy.login(loginData.wrongUsername, loginData.password)
        cy.url().should('include', '/login')
        cy.get('#flash').should('contain', 'username is invalid')
    })

    it('login success and logout seccess', () => {
        cy.login(loginData.username, loginData.password)
        cy.url().should('include', '/secure')
        cy.get('#flash').should('contain', 'logged into a secure')

        cy.contains('Logout').click()
        cy.url().should('include', '/login')
        cy.get('#flash').should('contain', 'logged out')
    });
});
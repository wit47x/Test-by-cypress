describe('กรอกข้อมูลครบทุกช่อง ',{ baseUrl: 'https://demoqa.com' }, () => {
    const firstName = 'John'
    const lastName = 'Doe'
    const email = 'john.doe@example.com'
    const phoneNumber = '0987654321'
    const day = '08'
    const month = 'May'
    const year = '2000'
    const dateOfBirth = day + ' ' + month + ',' + year
    const address = '123 Main St, Anytown, USA'
    const state = 'NCR'
    const city = 'Delhi'


    it('can fill and submit practice form', () => {

        cy.visit('/automation-practice-form')

        cy.contains('h1', 'Practice Form').should('be.visible')

        cy.get('#firstName').type(firstName)
        cy.get('#lastName').type(lastName)
        cy.get('#userEmail').type(email)
        cy.get('#gender-radio-1').check({ force: true })
        cy.get('#userNumber').type(phoneNumber)
        cy.get('#dateOfBirthInput').click()
        cy.get('.react-datepicker__month-select').select(month)
        cy.get('.react-datepicker__year-select').select(year)
        cy.get('.react-datepicker__day--0' + day).not('.react-datepicker__day--outside-month').click()
        cy.get('#subjectsInput').type('Maths')
        cy.get('#subjectsInput').type('{enter}')
        cy.get('#hobbies-checkbox-1').check({ force: true })
        cy.get('#uploadPicture').selectFile('cypress/fixtures/example.json')
        cy.get('#currentAddress').type(address)
        cy.get('#state').click().type(state + '{enter}')
        cy.get('#city').click().type(city + '{enter}')

        cy.get('#submit').click()

        cy.get('#example-modal-sizes-title-lg').should('contain', 'Thanks for submitting the form')

        cy.get('.table-responsive')
            .should('contain', firstName + ' ' + lastName)
            .and('contain', email)
            .and('contain', 'Male')
            .and('contain', phoneNumber)
            .and('contain', dateOfBirth)
            .and('contain', 'Maths')
            .and('contain', 'Sports')
            .and('contain', 'example.json')
            .and('contain', address)
            .and('contain', state + ' ' + city)

        // cy.get('#closeLargeModal').click({force: true})
        // cy.get('.modal-content').should('not.exist')

    })

    it('ไม่กรอกข้อมูล แล้ววกด submit', () => {
        cy.visit('/automation-practice-form')

        cy.get('#submit').click()
        cy.get('.modal-content').should('not.exist')

        cy.get('#userForm').should('have.class', 'was-validated')
        
        cy.get('#firstName:invalid').should('exist')
        cy.get('#lastName:invalid').should('exist')
        cy.get('#gender-radio-1:invalid').should('exist')
        cy.get('#userNumber:invalid').should('exist')
    });
})
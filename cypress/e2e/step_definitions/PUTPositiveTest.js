import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import { faker } from "@faker-js/faker";

Given('que o usuario tenha pelo menos uma pessoa cadastrada', () => {
    const name = faker.person.fullName();
    const email = faker.internet.email();
    const gender = faker.person.sexType();
    const status = "active"

    cy.createUser(name, email, gender, status)
});

And('tenho que alterar um cadastro', () => {
    return true;
})

When('o usuario envia uma requisicao PUT para o endpoint', () => {

    cy.get("@createdUserId").then((userID) => {
        cy.editUser(userID).then((updateResponse) => {
            expect(updateResponse.body).to.have.property('id');
            expect(updateResponse.body).to.have.property('name');
            expect(updateResponse.body).to.have.property('email');
            expect(updateResponse.body).to.have.property('gender');
            expect(updateResponse.body).to.have.property('status');
        })
        cy.deleteUser(userID)
    })
});


Then('o usuario recebera o codigo 200, de usuário alterado', () => {
    return true;
});
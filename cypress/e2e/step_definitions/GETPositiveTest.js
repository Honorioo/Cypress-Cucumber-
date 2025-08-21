import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import { faker } from "@faker-js/faker";

Given('que o usuario tenha pelo menos uma pessoa cadastrada', () => {
    const name = faker.person.fullName();
    const email = faker.internet.email();
    const gender = faker.person.sexType();
    const status = "active"

    cy.createUser(name, email, gender, status)   
});

When('o usuario envia uma requisicao GET para o endpoint', () => {
    cy.searchUser().then((getResponse) => {
            expect(getResponse.status).to.equal(200);
            getResponse.body.forEach((element) => {
                expect(element).to.have.property("id");
                expect(element).to.have.property("name");
                expect(element).to.have.property("email");
                expect(element).to.have.property("gender");
                expect(element).to.have.property("status");
            });
        });
});

When('o usuario envia uma requisicao GET por ID para o endpoint', () => {
    cy.get("@createdUserId").then((userID) => {
        cy.searchID(userID).then((getResponse) => {
            expect(getResponse.status).to.equal(200);
            getResponse.body.forEach((element) => {
                expect(element).to.have.property("id");
                expect(element).to.have.property("name");
                expect(element).to.have.property("email");
                expect(element).to.have.property("gender");
                expect(element).to.have.property("status");
            });
        });
        cy.deleteUser(userID)
    })
});

Then('o usuario recebera informacoes sobre a pessoa cadastrada, retornando corretamente o ID, Name, Email, Gender e Status', () => {
    return true;
})


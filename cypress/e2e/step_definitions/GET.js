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
    cy.searchUser()
});

When('o usuario envia uma requisicao GET por ID para o endpoint', () => {
    cy.get("@createdUserId").then((userID) => {
        cy.searchID(userID)
        cy.deleteUser(userID)
    })
});

Then('o usuario recebera informacoes sobre a pessoa cadastrada', () => {
    return true;
});


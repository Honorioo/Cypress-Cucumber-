import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import { faker } from "@faker-js/faker";

Given('que o usuario precise cadastrar uma nova pessoa', () => {
    return true;
});

When('o usuario enviar uma requisicao POST para o endpoint, enviando corretamente os dados', () => {
    const name = faker.person.fullName();
    const email = faker.internet.email();
    const gender = faker.person.sexType();
    const status = "active"

    cy.createUser(name, email, gender, status)

    cy.get("@createdUserId").then((userID) => {
        cy.deleteUser(userID)
    })
});

Then('o usuario recebera o codigo 201, de usuário cadastrado', () => {
    return true;
});
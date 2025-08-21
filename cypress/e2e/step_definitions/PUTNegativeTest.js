import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";
import { faker } from "@faker-js/faker";

Given('que o usuario tenha pelo menos uma pessoa cadastrada', () => {
    const name = faker.person.fullName();
    const email = faker.internet.email();
    const gender = faker.person.sexType();
    const status = "active";

    cy.createUser(name, email, gender, status);
});

And('o usuario precise editar uma nova pessoa', () => {
    return true;
});

When('o usuario enviar uma requisicao PUT para o endpoint com os dados errados', () => {
    const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b";
    const url = "https://gorest.co.in/public/v2/users/";

    cy.get("@createdUserId").then((userID) => {
        cy.request({
            method: "PUT",
            url: url + userID,
            headers: {
                Authorization: `Bearer ${key}`,
                "Content-Type": "application/json",
            },
            body: {
                name: 20,
                email: "Teste.com.falho", 
                gender: "men", 
                status: "activre", 
            },
            failOnStatusCode: false,
        }).then((postResponse) => {
            expect(postResponse.status).to.equal(404);
        });

        cy.deleteUser(userID)
    });
});

Then('o usuario recebera o codigo de erro 404', () => {
    return true;
});

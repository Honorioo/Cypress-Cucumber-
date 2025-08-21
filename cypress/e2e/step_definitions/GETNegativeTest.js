import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import { faker } from "@faker-js/faker";

Given('que eu tenha uma key errada', () => {
    return true;
});

When('o usuario envia uma requisicao GET para o endpoint', () => {
    const url = "https://gorest.co.in/public/v2/users/"

    cy.request({
        method: "GET",
        url: url,
        headers: {
            Authorization:
                `Bearer 98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b`,
            "Content-Type": "application/json",
        },
        failOnStatusCode: false
    }).then((getResponse) => {
        expect(getResponse.status).to.equal(401);
    });
});

Then('deve retornar o erro 401 não listando os usuários cadastrados', () => {
    return true;
})

Given('que um ID errado das pessoas cadastradas', () => {
    return true;
});

When('o usuario envia uma requisicao GET por ID para o endpoint, porém eu passe um ID diferente do cadastrado', () => {
    const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b"
    const url = "https://gorest.co.in/public/v2/users/"

    cy.request({
        method: "DELETE",
        url: url + 1452,
        headers: {
            Authorization: `Bearer ${key}`,
            "Content-Type": "application/json",
        },
        failOnStatusCode: false,
    }).then((postResponse) => {
        expect(postResponse.status).to.equal(404);
    });
});

Then('deve retornar o erro 404 não listando nenhum usuário cadastrado', () => {
    return true;
})


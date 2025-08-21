import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

Given('que o usuario precise cadastrar uma nova pessoa', () => {
    return true;
});

When('o usuario enviar uma requisicao POST para o endpoint com os dados errados', () => {
    const key = "98b1d0d534625e460d1a84dd925c0494e07006cc37816c3534d05f2aa5e54f9b"
    const url = "https://gorest.co.in/public/v2/users/"

    cy.request({
        method: "POST",
        url: url,
        headers: {
            Authorization:
                `Bearer ${key}`,
            "Content-Type": "application/json",
        },
        body: {
            "name": 20,
            "email": "Teste.com.falho",
            "gender": "men",
            "status": "activre"
        },
        failOnStatusCode: false
    }).then((postResponse) => {
        expect(postResponse.status).to.equal(422);
    })
});


Then('o usuario recebera o codigo de erro 422', () => {
    return true;
});
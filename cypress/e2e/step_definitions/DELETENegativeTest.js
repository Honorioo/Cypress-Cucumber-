import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import { faker } from "@faker-js/faker";

Given('que eu tenha um ID que não existe no sistema', () => {
    return true;
});


When('o usuario envia uma requisicao DELETE para o endpoint, com o id incorreto', () => {
    const url = "https://gorest.co.in/public/v2/users/"
    const key = "39b5612fef86afcb7a04d81869b73685092dd643c9f3e1156ba91d2645ff9922"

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

Then('o usuario recebera o codigo de erro 404', () => {
    return true;
});


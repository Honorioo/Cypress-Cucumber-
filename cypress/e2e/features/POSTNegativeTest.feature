Feature: CRUD GORest

Scenario: POST Negative Test pessoa
  Given que o usuario precise cadastrar uma nova pessoa
  When o usuario enviar uma requisicao POST para o endpoint com os dados errados
  Then o usuario recebera o codigo de erro 422
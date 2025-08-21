Feature: CRUD GORest

Scenario: POST Positive Test pessoa
  Given que o usuario precise cadastrar uma nova pessoa
  When o usuario enviar uma requisicao POST para o endpoint, enviando corretamente os dados
  Then o usuario recebera o codigo 201, de usuário cadastrado
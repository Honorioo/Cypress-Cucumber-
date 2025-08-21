Feature: CRUD GORest

Scenario: POST pessoa
  Given que o usuario precise cadastrar uma nova pessoa
  When o usuario enviar uma requisicao POST para o endpoint
  Then o usuario recebera o codigo 201, de usuário cadastrado
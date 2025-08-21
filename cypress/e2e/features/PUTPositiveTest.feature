Feature: CRUD GORest

Scenario: PUT Positive Test pessoa
  Given que o usuario tenha pelo menos uma pessoa cadastrada
  And tenho que alterar um cadastro
  When o usuario envia uma requisicao PUT para o endpoint
  Then o usuario recebera o codigo 200, de usuário alterado

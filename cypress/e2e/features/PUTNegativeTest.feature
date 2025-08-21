Feature: CRUD GORest

Scenario: PUT Negative Test pessoa
  Given que o usuario tenha pelo menos uma pessoa cadastrada
  And o usuario precise editar uma nova pessoa
  When o usuario enviar uma requisicao PUT para o endpoint com os dados errados
  Then o usuario recebera o codigo de erro 404
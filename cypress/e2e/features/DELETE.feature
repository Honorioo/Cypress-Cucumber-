Feature: CRUD GORest

Scenario: DELETE pessoa
  Given que o usuario tenha pelo menos uma pessoa cadastrada
  And preciso excluir um cadastro
  When o usuario envia uma requisicao DELETE para o endpoint
  Then o usuario recebera o codigo 204, de usuário deletado

Feature: CRUD GORest

Scenario: DELETE pessoa
  Given que eu tenha um ID que não existe no sistema
  When o usuario envia uma requisicao DELETE para o endpoint, com o id incorreto
  Then o usuario recebera o codigo de erro 404

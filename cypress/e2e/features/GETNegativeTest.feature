Feature: CRUD GORest

    Scenario: GET Negative Test pessoa
      Given que eu tenha uma key errada
      When o usuario envia uma requisicao GET para o endpoint
      Then deve retornar o erro 401 não listando os usuários cadastrados

  Scenario: GET ID Negative Test pessoa
    Given que um ID errado das pessoas cadastradas
    When o usuario envia uma requisicao GET por ID para o endpoint, porém eu passe um ID diferente do cadastrado
    Then deve retornar o erro 404 não listando nenhum usuário cadastrado

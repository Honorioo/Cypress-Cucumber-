Feature: CRUD GORest

  Scenario: GET Positive Test pessoa
    Given que o usuario tenha pelo menos uma pessoa cadastrada
    When o usuario envia uma requisicao GET para o endpoint
    Then o usuario recebera informacoes sobre a pessoa cadastrada, retornando corretamente o ID, Name, Email, Gender e Status

  Scenario: GET ID Positive Test pessoa
    Given que o usuario tenha pelo menos uma pessoa cadastrada
    When o usuario envia uma requisicao GET por ID para o endpoint
    Then o usuario recebera informacoes sobre a pessoa cadastrada, retornando corretamente o ID, Name, Email, Gender e Status

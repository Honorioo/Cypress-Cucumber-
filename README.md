# Cypress-Cucumber

> Projeto de automação de testes com **Cypress** integrado ao **Cucumber (BDD)** para escrita de cenários em Gherkin.

## 🚀 Como usar

### Pré-requisitos

* **Node.js** (LTS recomendado)
* **npm**

### Instalação

```bash
# clone o repositório
git clone https://github.com/Honorioo/Cypress-Cucumber-.git
cd Cypress-Cucumber-

# instale as dependências
npm install
```

### Executando os testes

Abrir o Cypress:

```bash
npx cypress open
```

Rodar todos os testes em modo headless:

```bash
npx cypress run
```

## 📂 Estrutura

```
cypress/
├─ e2e/            # testes com steps definidos
├─ fixtures/       # massa de dados
├─ support/        # comandos customizados
└─ features/       # cenários em Gherkin (.feature)
cypress.config.js
package.json
```

## 🧩 Cucumber (BDD)

* Escreva os cenários em arquivos `.feature`.
* Steps ficam em `cypress/e2e/` com sintaxe **Given/When/Then**.

Exemplo:

```gherkin
Feature: Login
  Scenario: Login com sucesso
    Given que o usuário acesse a página de login
    When informar credenciais válidas
    Then deve ser redirecionado para a dashboard
```

## 🤝 Contribuição

1. Crie uma branch: `git checkout -b feat/nova-feature`
2. Commit: `git commit -m "feat: descrição"`
3. Push: `git push origin feat/nova-feature`
4. Abra um Pull Request

## 📄 Licença

Adicione o arquivo `LICENSE` na raiz do projeto (ex.: MIT).

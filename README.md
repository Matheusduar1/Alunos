# Notas de Alunos (MVC + JSON)

Projeto organizado no padrão **MVC (Model - View - Controller)** utilizando HTML5 semântico, CSS e JavaScript puro, com os dados do sistema estruturados em **JSON**.

## Estrutura de pastas

```text
Alunos/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    ├── models/
    │   ├── alunos.js
    │   └── aluno-model.js
    ├── views/
    │   ├── tabela-alunos-view.js
    │   ├── form-aluno-view.js
    │   └── filtro-view.js
    ├── controllers/
    │   ├── aluno-controller.js
    │   └── consultar-alunos.js
    └── app.js
```

## Responsabilidade de cada camada

- **Model**
  - `js/models/alunos.js`: dados de origem em JSON (`listaAlunos`), `obterAlunos()` para acessá-los e `adicionarAlunoJson()`/`removerAlunoJson()` para gravar e remover.
  - `js/models/aluno-model.js`: estado atual do sistema (lista em memória) e regras de negócio (validação, média, aprovação, filtragem e `carregar`), sem acessar o HTML (`document`).
- **View (`js/views/*.js` + `index.html` + `css/style.css`)**: cuida apenas da interface e da manipulação do DOM (desenhar linhas da tabela, ler campos do formulário/filtros e exibir alertas).
- **Controllers**
  - `js/controllers/aluno-controller.js`: cadastro, exclusão e filtros.
  - `js/controllers/consultar-alunos.js`: reage ao botão "Consultar alunos", busca o JSON no Model e pede para a View montar a tabela.
- **Inicialização (`js/app.js`)**: inicia os controllers (`AlunoController.iniciar()` e `ConsultarAlunosController.iniciar()`).

## Fluxo MVC

```text
Usuário ──(interage na tela)──▶ View ──(evento)──▶ Controller ──(atualiza/consulta)──▶ Model
                                 ▲                                                       │
                                 └──────────────(redesenha a tela)── Controller ◀────────┘
```

## Dados em JSON

JSON (JavaScript Object Notation) é um formato padronizado de texto para organizar dados. Um aluno é representado assim:

```json
{
  "nome": "Marcos",
  "trabalho": 10.0,
  "prova": 10.0
}
```

Antes, a tabela do HTML era a origem dos dados. Agora **o JSON é a origem dos dados** e a tabela é apenas a representação visual:

```text
JSON (dados) ──▶ Controller ──▶ View
```

- O Model não entrega os dados diretamente: entrega uma forma de acessar os dados (`obterAlunos()`).
- A tabela começa vazia e é montada ao clicar em **Consultar alunos**, sem ler nada do HTML.
- Cadastrar um aluno grava o registro também na lista JSON (`adicionarAlunoJson`) e excluir remove de lá (`removerAlunoJson`); por isso, ao consultar novamente, os alunos cadastrados continuam aparecendo.
- Os dados ficam na memória do navegador: ao recarregar a página, a lista volta ao conteúdo original do `alunos.js` (para salvar de verdade será necessário um servidor, assunto das próximas aulas).

## Semântica HTML5

- `header`, `main` e `section` com `aria-labelledby` estruturam as áreas da página.
- `<search>` agrupa os filtros de busca por nome (`<input type="search">`) e por situação.
- `<p class="acoes-tabela">` contém o botão "Consultar alunos", acima da tabela.
- `<p>` agrupa cada campo do formulário (`label` + controle) e os botões de ação, dentro de `fieldset` com `legend`.
- `<table>` organizada com `thead`, `tbody` e `th` com `scope`.
- Única `<div>` mantida: `#divMensagens` (`role="status"` e `aria-live="polite"`), por ser um contêiner genérico para exibir os alertas de validação.

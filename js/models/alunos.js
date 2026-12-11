// MODEL (Dados): lista de alunos em formato JSON (JavaScript Object Notation).
// Os dados do sistema existem aqui, fora da tela. A tabela é apenas a representação visual deles.
// Cada aluno tem um "id" único, usado para identificar o registro ao excluir.

var listaAlunos = [
    { "id": 1, "nome": "Marcos", "trabalho": 10.0, "prova": 10.0 },
    { "id": 2, "nome": "Elvis", "trabalho": 7.0, "prova": 4.0 },
    { "id": 3, "nome": "Aline", "trabalho": 9.5, "prova": 10.0 },
    { "id": 4, "nome": "Lucas", "trabalho": 8.0, "prova": 7.0 },
    { "id": 5, "nome": "Luís", "trabalho": 6.0, "prova": 9.5 },
    { "id": 6, "nome": "Gabriel", "trabalho": 5.2, "prova": 7.8 }
];

// O Model não entrega os dados diretamente: entrega uma forma de acessar os dados
function obterAlunos() {
    return listaAlunos;
}

// Grava um novo aluno na lista JSON (assim ele continua aparecendo ao consultar novamente)
function adicionarAlunoJson(aluno) {
    listaAlunos.push({
        "id": aluno.id,
        "nome": aluno.nome,
        "trabalho": aluno.trabalho,
        "prova": aluno.prova
    });
}

// Remove da lista JSON o aluno com o id informado
function removerAlunoJson(id) {
    for (let i = 0; i < listaAlunos.length; i++) {
        if (listaAlunos[i].id == id) {
            listaAlunos.splice(i, 1);
            return;
        }
    }
}

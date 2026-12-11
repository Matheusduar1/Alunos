// VIEW (Formulário): lê os campos do formulário de cadastro, limpa os dados
// e exibe ou limpa mensagens de alerta na tela.

var FormAlunoView = {
    // Retorna um objeto com os valores digitados no formulário
    obterDados: function () {
        var frmAluno = document.querySelector("#frmAluno");
        return {
            nome: frmAluno.nome.value.trim(),
            trabalho: frmAluno.trabalho.value,
            prova: frmAluno.prova.value
        };
    },

    // Reseta os campos do formulário após o cadastro
    limpar: function () {
        var frmAluno = document.querySelector("#frmAluno");
        if (frmAluno) {
            frmAluno.reset();
        }
    },

    // Remove todas as mensagens exibidas em #divMensagens
    limparMensagens: function () {
        var divMensagens = document.querySelector("#divMensagens");
        if (divMensagens) {
            divMensagens.textContent = "";
        }
    },

    // Cria e exibe uma mensagem de alerta em #divMensagens
    exibirMensagem: function (texto) {
        var msg = document.createElement("p");
        msg.classList.add("alert");
        msg.classList.add("alert-warning");
        msg.textContent = texto;

        var divMensagens = document.querySelector("#divMensagens");
        if (divMensagens) {
            divMensagens.appendChild(msg);
        }
    }
};

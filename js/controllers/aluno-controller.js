// CONTROLLER: faz a ligação entre as Views (HTML/eventos) e o Model (dados/regras).
// Escuta as ações do usuário, atualiza o Model e pede para a View redesenhar a tela.

var AlunoController = {
    // Inicializa a aplicação: desenha a tabela inicial e registra os eventos da tela
    iniciar: function () {
        AlunoController.atualizarTabela();

        var frmAluno = document.querySelector("#frmAluno");
        if (frmAluno) {
            frmAluno.addEventListener("submit", function (event) {
                AlunoController.salvarAluno(event);
            });
        }

        // Usa delegação de eventos na tabela (funciona para todas as linhas criadas dinamicamente)
        var tabela = document.querySelector("#tabela-alunos");
        if (tabela) {
            tabela.addEventListener("click", function (event) {
                AlunoController.excluirAluno(event);
            });
        }

        var campoFiltroNome = document.querySelector("#filtrar-tabela");
        if (campoFiltroNome) {
            campoFiltroNome.addEventListener("input", function () {
                AlunoController.atualizarTabela();
            });
        }

        var campoFiltroSituacao = document.querySelector("#filtrar-situacao");
        if (campoFiltroSituacao) {
            campoFiltroSituacao.addEventListener("change", function () {
                AlunoController.atualizarTabela();
            });
        }
    },

    // Lê os filtros atuais na View, pede os alunos filtrados ao Model e manda a tabela renderizar
    atualizarTabela: function () {
        var textoBusca = FiltroView.obterTextoBusca();
        var situacao = FiltroView.obterSituacao();
        var alunosFiltrados = AlunoModel.filtrar(textoBusca, situacao);
        TabelaAlunosView.renderizar(alunosFiltrados);
    },

    // Recebe o submit do formulário, valida no Model e, se válido, salva e atualiza a tela
    salvarAluno: function (event) {
        event.preventDefault();

        FormAlunoView.limparMensagens();

        var dados = FormAlunoView.obterDados();
        var erro = AlunoModel.validar(dados.nome, dados.trabalho, dados.prova);

        if (erro != "") {
            FormAlunoView.exibirMensagem(erro);
            return;
        }

        AlunoModel.adicionar(dados.nome, dados.trabalho, dados.prova);
        FormAlunoView.limpar();
        AlunoController.atualizarTabela();
    },

    // Verifica se o clique foi no botão excluir, remove do Model pelo id e atualiza a tabela
    excluirAluno: function (event) {
        var elementoClicado = event.target;

        if (elementoClicado.classList.contains("btn-excluir")) {
            var id = Number(elementoClicado.dataset.id);
            AlunoModel.remover(id);
            AlunoController.atualizarTabela();
        }
    }
};

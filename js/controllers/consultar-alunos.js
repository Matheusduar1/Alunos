// CONTROLLER (Consultar alunos): reage ao clique no botão "Consultar alunos",
// busca os dados em JSON no Model e pede para a View montar a tabela.
// Não lê nada da tabela e não cria HTML manualmente.

var ConsultarAlunosController = {
    // Registra o evento de clique do botão
    iniciar: function () {
        var btnConsultar = document.querySelector("#btnConsultarAluno");
        if (btnConsultar) {
            btnConsultar.addEventListener("click", function () {
                ConsultarAlunosController.consultar();
            });
        }
    },

    // Fluxo: JSON (dados) -> Controller -> View
    consultar: function () {
        var listaAlunos = obterAlunos();     // <- vem do model (JSON)
        AlunoModel.carregar(listaAlunos);    // <- estado atual do sistema
        AlunoController.atualizarTabela();   // <- a View monta as linhas (respeitando os filtros)
    }
};

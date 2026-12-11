// VIEW (Filtros): lê os valores atuais dos campos de filtro por nome e por situação.

var FiltroView = {
    // Retorna o texto digitado no campo de filtro por nome
    obterTextoBusca: function () {
        var campoFiltroNome = document.querySelector("#filtrar-tabela");
        if (!campoFiltroNome) {
            return "";
        }
        return campoFiltroNome.value;
    },

    // Retorna a situação selecionada ("todos", "aprovados" ou "reprovados")
    obterSituacao: function () {
        var campoFiltroSituacao = document.querySelector("#filtrar-situacao");
        if (!campoFiltroSituacao) {
            return "todos";
        }
        return campoFiltroSituacao.value;
    }
};

// VIEW (Tabela): responsável por desenhar e atualizar as linhas da tabela de alunos no HTML.
// Não contém regras de negócio; apenas formata e exibe os dados recebidos.

var TabelaAlunosView = {
    // Limpa o tbody e renderiza todas as linhas da lista de alunos informada
    renderizar: function (alunos) {
        var tbodyTabela = document.querySelector("#tabela-alunos tbody");
        if (!tbodyTabela) {
            return;
        }

        tbodyTabela.innerHTML = "";

        // Estado vazio: nenhum aluno para mostrar (antes de consultar ou quando o filtro não encontra ninguém)
        if (alunos.length == 0) {
            var linhaVazia = document.createElement("tr");
            var colunaVazia = document.createElement("td");
            colunaVazia.colSpan = 5;
            colunaVazia.classList.add("td-vazio");
            colunaVazia.textContent = "Nenhum aluno para exibir. Clique em \"Consultar alunos\".";
            linhaVazia.appendChild(colunaVazia);
            tbodyTabela.appendChild(linhaVazia);
            return;
        }

        for (let i = 0; i < alunos.length; i++) {
            var linhaAluno = TabelaAlunosView.criaLinhaAluno(alunos[i]);
            tbodyTabela.appendChild(linhaAluno);
        }
    },

    // Cria e monta o elemento <tr> completo do aluno com notas formatadas, média e destaque de reprovação
    criaLinhaAluno: function (aluno) {
        var linhaAluno = document.createElement("tr");
        linhaAluno.classList.add("aluno");

        var media = AlunoModel.calcularMedia(aluno);
        var textoMedia = "";

        if (media == null) {
            textoMedia = "Notas inválidas, verifique.";
        } else {
            textoMedia = media.toFixed(2);
            // Se não atingir a média mínima, marca a linha como reprovado (fundo vermelho)
            if (AlunoModel.estaAprovado(aluno) == false) {
                linhaAluno.classList.add("aluno-reprovado");
            }
        }

        var trabalhoFormatado = TabelaAlunosView.formatarNota(aluno.trabalho);
        var provaFormatada = TabelaAlunosView.formatarNota(aluno.prova);

        linhaAluno.appendChild(TabelaAlunosView.criaColunaNome(aluno.nome));
        linhaAluno.appendChild(TabelaAlunosView.criaColuna(trabalhoFormatado, "td-trabalho"));
        linhaAluno.appendChild(TabelaAlunosView.criaColuna(provaFormatada, "td-prova"));
        linhaAluno.appendChild(TabelaAlunosView.criaColuna(textoMedia, "td-media"));
        linhaAluno.appendChild(TabelaAlunosView.criaColunaAcoes(aluno.id));

        return linhaAluno;
    },

    // Formata a nota com 1 casa decimal quando válida, ou mantém como texto
    formatarNota: function (nota) {
        if (AlunoModel.validarNota(nota)) {
            return Number(nota).toFixed(1);
        }
        return String(nota);
    },

    criaColunaNome: function (nome) {
        var colunaNome = document.createElement("th");
        colunaNome.scope = "row";
        colunaNome.classList.add("td-nome");
        colunaNome.textContent = nome;
        return colunaNome;
    },

    criaColuna: function (valor, classe) {
        var coluna = document.createElement("td");
        coluna.textContent = valor;
        coluna.classList.add(classe);
        return coluna;
    },

    criaColunaAcoes: function (id) {
        var colunaAcoes = document.createElement("td");
        colunaAcoes.classList.add("td-acoes");

        var botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.classList.add("btn-excluir");
        botaoExcluir.textContent = "excluir";
        botaoExcluir.dataset.id = id;

        colunaAcoes.appendChild(botaoExcluir);
        return colunaAcoes;
    }
};

// MODEL: guarda o ESTADO atual do sistema (lista de alunos em memória) e as regras de negócio
// (validação das notas, cálculo da média e situação de aprovação).
// Os dados de origem (JSON) ficam em js/models/alunos.js.
// O Model NÃO acessa o HTML (não usa document).

var AlunoModel = {
    // Média mínima para o aluno ser considerado aprovado
    MEDIA_MINIMA: 7,

    // Lista de alunos exibidos no momento (estado atual da tela)
    alunos: [],

    // Gera um id único: maior id existente nos dados (JSON) + 1
    gerarId: function () {
        var lista = obterAlunos();
        var maiorId = 0;
        for (let i = 0; i < lista.length; i++) {
            if (lista[i].id > maiorId) {
                maiorId = lista[i].id;
            }
        }
        return maiorId + 1;
    },

    // Cria um aluno com id único, adiciona no estado atual E grava nos dados (JSON). Retorna o aluno.
    adicionar: function (nome, trabalho, prova) {
        var aluno = {
            id: AlunoModel.gerarId(),
            nome: String(nome).trim(),
            trabalho: trabalho,
            prova: prova
        };
        AlunoModel.alunos.push(aluno);
        adicionarAlunoJson(aluno);   // <- grava no JSON para não sumir ao consultar
        return aluno;
    },

    // Substitui o estado atual pelos alunos recebidos (ex.: dados em JSON vindos de obterAlunos()).
    // Cria cópias dos registros, sem alterar a lista JSON original.
    carregar: function (lista) {
        AlunoModel.alunos = [];
        for (let i = 0; i < lista.length; i++) {
            AlunoModel.alunos.push({
                id: lista[i].id,
                nome: lista[i].nome,
                trabalho: lista[i].trabalho,
                prova: lista[i].prova
            });
        }
    },

    // Remove o aluno com o id informado do estado atual E dos dados (JSON)
    remover: function (id) {
        for (let i = 0; i < AlunoModel.alunos.length; i++) {
            if (AlunoModel.alunos[i].id == id) {
                AlunoModel.alunos.splice(i, 1);
                break;
            }
        }
        removerAlunoJson(id);   // <- remove do JSON para não voltar ao consultar
    },

    // Verifica se uma nota é um número válido entre 0 e 10. Retorna true se válida ou false caso contrário.
    validarNota: function (nota) {
        var textoNota = String(nota).trim();

        if (textoNota.length == 0 || isNaN(Number(textoNota))) {
            return false;
        }

        var valor = Number(textoNota);

        if (valor < 0 || valor > 10) {
            return false;
        }

        return true;
    },

    // Valida os dados do formulário. Retorna a mensagem do PRIMEIRO erro encontrado, ou "" se estiver tudo certo.
    validar: function (nome, trabalho, prova) {
        if (String(nome).trim().length == 0) {
            return "Nome inválido.";
        }

        if (AlunoModel.validarNota(trabalho) == false) {
            return "Nota do trabalho inválida.";
        }

        if (AlunoModel.validarNota(prova) == false) {
            return "Nota da prova inválida.";
        }

        return "";
    },

    // Calcula a média aritmética (Number) entre trabalho e prova; retorna null se alguma nota for inválida.
    calcularMedia: function (aluno) {
        if (AlunoModel.validarNota(aluno.trabalho) == false || AlunoModel.validarNota(aluno.prova) == false) {
            return null;
        }

        var mediaAluno = (Number(aluno.trabalho) + Number(aluno.prova)) / 2;
        return mediaAluno;
    },

    // Retorna true se a média for válida e maior ou igual à MEDIA_MINIMA, ou false caso contrário.
    estaAprovado: function (aluno) {
        var media = AlunoModel.calcularMedia(aluno);

        if (media == null) {
            return false;
        }

        if (media >= AlunoModel.MEDIA_MINIMA) {
            return true;
        }

        return false;
    },

    // Retorna os alunos que passam no filtro de nome (contém o texto, sem diferenciar maiúsculas) E no filtro de situação.
    // situacao: "todos" | "aprovados" | "reprovados". Aluno com notas inválidas conta como NÃO aprovado.
    filtrar: function (textoBusca, situacao) {
        var busca = String(textoBusca || "").trim().toLowerCase();
        var resultado = [];

        for (let i = 0; i < AlunoModel.alunos.length; i++) {
            var aluno = AlunoModel.alunos[i];
            var nome = aluno.nome.toLowerCase();

            // Filtro por nome: se houver texto digitado, exige que o nome contenha esse trecho
            var passaNome = true;
            if (busca.length > 0) {
                if (nome.includes(busca) == false) {
                    passaNome = false;
                }
            }

            // Filtro por situação (aprovado / reprovado) usando estaAprovado()
            var passaSituacao = true;
            if (situacao == "aprovados") {
                if (AlunoModel.estaAprovado(aluno) == false) {
                    passaSituacao = false;
                }
            } else if (situacao == "reprovados") {
                if (AlunoModel.estaAprovado(aluno) == true) {
                    passaSituacao = false;
                }
            }

            // Só inclui o aluno se ele atender aos dois filtros simultaneamente
            if (passaNome && passaSituacao) {
                resultado.push(aluno);
            }
        }

        return resultado;
    }
};

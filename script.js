const perguntas = [
    { texto: "Qual linguagem é usada para estruturar páginas web?", assunto: "HTML", opcoes: ["Python", "HTML", "JavaScript", "Ruby"], correta: "HTML" },
    { texto: "Na URL https://www.google.com, o que é google.com?", assunto: "Endereços da web", opcoes: ["Protocolo", "Porta", "Domínio", "Caminho"], correta: "Domínio" },
    { texto: "Qual destas senhas é a mais difícil de adivinhar?", assunto: "Senhas", opcoes: ["12345678", "senha123", "programador", "Ab23!kao8Anmd#"], correta: "Ab23!kao8Anmd#" },
    { texto: "Em que ano foi publicada a primeira descrição do HTML?", assunto: "HTML", opcoes: ["1985", "1991", "1998", "2005"], correta: "1991" },
    { texto: "Qual par contém duas linguagens de programação?", assunto: "Linguagens de programação", opcoes: ["HTML e CSS", "CSS e Java", "JavaScript e Java", "HTML e JavaScript"], correta: "JavaScript e Java" },
    { texto: "Qual extensão identifica um documento HTML?", assunto: "HTML", opcoes: [".html", ".css", ".js", ".png"], correta: ".html" },
    { texto: "Qual atributo define o tipo de um input?", assunto: "HTML", opcoes: ["id", "name", "placeholder", "type"], correta: "type" },
    { texto: "Qual linguagem é representada pelo logotipo?", assunto: "Linguagens de programação", opcoes: ["Ruby", "Python", "Java", "PHP"], correta: "Java", mostrarImagem: true }
];

const dicasPorAssunto = {
    "HTML": "Revise a origem do HTML. Depois crie um arquivo .html com um formulário e compare campos com diferentes valores de type.",
    "Endereços da web": "Separe uma URL em protocolo, domínio e caminho. Compare duas páginas do mesmo site para ver qual parte muda.",
    "Senhas": "Compare exemplos fictícios de senhas e identifique padrões previsíveis, como sequências numéricas e palavras comuns.",
    "Linguagens de programação": "Compare o papel de HTML, CSS e JavaScript em uma página. Depois, diferencie Java de JavaScript e identifique o símbolo de cada linguagem."
};

const formulario = document.querySelector("#questionario");
const alternativas = formulario.querySelector(".alternativas");
const enunciado = document.querySelector("#enunciado");
const progresso = document.querySelector("#progresso");
const voltar = document.querySelector("#voltar");
const resultado = document.querySelector("#resultado");
const pontuacao = document.querySelector("#pontuacao");
const respostas = [];
let etapa = 0;

function mostrarPergunta() {
    const pergunta = perguntas[etapa];
    enunciado.textContent = pergunta.texto;
    document.querySelector("#etapa").textContent = `Pergunta ${etapa + 1} de ${perguntas.length}`;
    progresso.max = perguntas.length;
    progresso.value = etapa + 1;
    document.querySelector("#imagem-pergunta").hidden = !pergunta.mostrarImagem;

    const cartoes = pergunta.opcoes.map(opcao => {
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "resposta";
        radio.value = opcao;
        radio.required = true;
        radio.checked = respostas[etapa] === opcao;

        const cartao = document.createElement("label");
        cartao.className = "cartao-alternativa";
        cartao.append(radio, opcao);
        return cartao;
    });
    alternativas.replaceChildren(...cartoes);
    voltar.disabled = etapa === 0;
    document.querySelector("#avancar").textContent = etapa === perguntas.length - 1 ? "Concluir quiz" : "Próxima";
}

alternativas.addEventListener("change", evento => {
    respostas[etapa] = evento.target.value;
});

voltar.addEventListener("click", () => {
    etapa--;
    mostrarPergunta();
    enunciado.focus();
});

formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    if (etapa < perguntas.length - 1) {
        etapa++;
        mostrarPergunta();
        enunciado.focus();
        return;
    }

    const errosPorAssunto = new Map();
    let acertos = 0;
    perguntas.forEach((pergunta, indice) => {
        if (respostas[indice] === pergunta.correta) {
            acertos++;
        } else {
            const erros = errosPorAssunto.get(pergunta.assunto) ?? 0;
            errosPorAssunto.set(pergunta.assunto, erros + 1);
        }
    });

    document.querySelector("#resumo").textContent =
        `Total de perguntas: ${perguntas.length} · Acertos: ${acertos} · Erros: ${perguntas.length - acertos}`;
    const maiorNumeroDeErros = Math.max(0, ...errosPorAssunto.values());
    const assuntos = [...errosPorAssunto.keys()].filter(assunto =>
        errosPorAssunto.get(assunto) === maiorNumeroDeErros
    );
    document.querySelector("#diagnostico").textContent = assuntos.length
        ? `Mais erros em: ${assuntos.join(", ")} (${maiorNumeroDeErros} por assunto).`
        : "Você acertou todas as perguntas!";
    const dicas = assuntos.length
        ? assuntos.map(assunto => dicasPorAssunto[assunto])
        : ["Pratique criando uma página HTML com uma pergunta e quatro alternativas."];
    document.querySelector("#dicas").replaceChildren(...dicas.map(dica => {
        const item = document.createElement("li");
        item.textContent = dica;
        return item;
    }));

    const itens = perguntas.map(pergunta => {
        const item = document.createElement("li");
        item.textContent = pergunta.correta;
        return item;
    });
    document.querySelector("#gabarito").replaceChildren(...itens);
    formulario.hidden = true;
    resultado.hidden = false;
    pontuacao.focus();
});

document.querySelector("#reiniciar").addEventListener("click", () => {
    respostas.length = 0;
    etapa = 0;
    resultado.querySelector("details").open = false;
    resultado.hidden = true;
    formulario.hidden = false;
    mostrarPergunta();
    enunciado.focus();
});

mostrarPergunta();

document.querySelector(".form-opiniao").addEventListener("submit", evento => {
    evento.preventDefault();
    alert("O envio de feedback ainda está indisponível.");
});

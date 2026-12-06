const valor = document.getElementById("valorDoacao");
const resultado = document.getElementById("resultadoDoacao");
const botao = document.getElementById("calcularDoacao");

botao.addEventListener("click", function () {
    const doacao = Number(valor.value);

    if (doacao <= 0 || !Number.isFinite(doacao)) {
        resultado.textContent = "Digite um valor válido.";
        resultado.style.color = "red";
        return;
    }

    const livros = Math.floor(doacao / 25);

    resultado.textContent = "Com R$ " + doacao.toFixed(2) +
        ", você pode ajudar na compra de aproximadamente " +
        livros + " livro(s)!";

    resultado.style.color = "green";
    resultado.style.fontWeight = "bold";
});

const cep = document.getElementById("cep");
const endereco = document.getElementById("endereco");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const estado = document.getElementById("estado");
const mensagemCep = document.getElementById("mensagemCep");

cep.addEventListener("input", async function () {
    const numeroCep = cep.value.replace(/\D/g, "");

    endereco.value = "";
    bairro.value = "";
    cidade.value = "";
    estado.value = "";
    mensagemCep.textContent = "";

    if (numeroCep.length !== 8) {
        cep.style.borderColor = "orange";
        return;
    }

    mensagemCep.textContent = "Buscando endereço...";

    try {
        const resposta = await fetch(
            "https://viacep.com.br/ws/" + numeroCep + "/json/"
        );

        if (!resposta.ok) {
            throw new Error("Erro na consulta");
        }

        const dados = await resposta.json();

        if (cep.value.replace(/\D/g, "") !== numeroCep) {
            return;
        }

        if (dados.erro) {
            mensagemCep.textContent = "CEP não encontrado.";
            mensagemCep.style.color = "red";
            cep.style.borderColor = "red";
            return;
        }

        endereco.value = dados.logradouro;
        bairro.value = dados.bairro;
        cidade.value = dados.localidade;
        estado.value = dados.uf;

        cep.style.borderColor = "green";
        mensagemCep.style.color = "green";
        mensagemCep.textContent = "Endereço encontrado!";
    } catch (erro) {
        mensagemCep.textContent = "Não foi possível consultar o CEP.";
        mensagemCep.style.color = "red";
    }
});

const email = document.getElementById("emailVoluntario");
const mensagemEmail = document.getElementById("mensagemEmail");

email.addEventListener("input", function () {
    if (email.validity.valid && email.value !== "") {
        email.style.borderColor = "green";
        mensagemEmail.textContent = "E-mail válido!";
        mensagemEmail.style.color = "green";
    } else {
        email.style.borderColor = "red";
        mensagemEmail.textContent = "Digite um e-mail válido.";
        mensagemEmail.style.color = "red";
    }
});

const formulario = document.getElementById("formVoluntario");
const mensagemForm = document.getElementById("mensagemForm");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nomeVoluntario").value;

    mensagemForm.textContent = "Obrigada, " + nome +
        "! Seu formulário foi validado com sucesso. Esta é uma demonstração.";

    mensagemForm.style.color = "green";
    mensagemForm.style.fontWeight = "bold";

    formulario.reset();
    mensagemEmail.textContent = "";
    mensagemCep.textContent = "";
    email.style.borderColor = "";
    cep.style.borderColor = "";
});

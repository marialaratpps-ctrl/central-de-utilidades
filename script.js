// ======================================
// CENTRAL DE UTILIDADES
// Projeto Integrador - Programação Web I
// ======================================


// FORMATAÇÃO DE VALORES EM REAIS

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// ======================================
// 1. CALCULADORA DE DESCONTOS
// ======================================

function calcularDesconto(preco, percentual) {
    const economia = preco * (percentual / 100);
    const precoFinal = preco - economia;

    return {
        economia: economia,
        precoFinal: precoFinal
    };
}

document.getElementById("form-desconto").addEventListener("submit", function(event) {

    event.preventDefault();

    const preco = Number(document.getElementById("preco-original").value);
    const percentual = Number(document.getElementById("percentual-desconto").value);

    const resultado = document.getElementById("resultado-desconto");

    if (!Number.isFinite(preco) || preco <= 0 ||
        !Number.isFinite(percentual) || percentual < 0 || percentual > 100) {

        resultado.textContent = "Informe um preço válido e um desconto entre 0 e 100%.";

        return;
    }

    const calculo = calcularDesconto(preco, percentual);

    resultado.innerHTML = `
        <p>Preço original: ${formatarMoeda(preco)}</p>
        <p>Desconto: ${percentual}%</p>
        <p>Valor economizado: ${formatarMoeda(calculo.economia)}</p>
        <p>Preço final: ${formatarMoeda(calculo.precoFinal)}</p>
    `;
});


// ======================================
// 2. CALCULADORA DE PARCELAS
// ======================================

function calcularParcelas(valor, quantidade) {
    return valor / quantidade;
}

document.getElementById("form-parcelas").addEventListener("submit", function(event) {

    event.preventDefault();

    const valor = Number(document.getElementById("valor-compra").value);
    const quantidade = Number(document.getElementById("quantidade-parcelas").value);

    const resultado = document.getElementById("resultado-parcelas");

    if (!Number.isFinite(valor) || valor <= 0 ||
        !Number.isInteger(quantidade) || quantidade <= 0) {

        resultado.textContent = "Informe valores válidos para realizar o cálculo.";

        return;
    }

    const parcela = calcularParcelas(valor, quantidade);

    resultado.innerHTML = `
        <p>Valor total: ${formatarMoeda(valor)}</p>
        <p>Quantidade de parcelas: ${quantidade}</p>
        <p>Valor de cada parcela: ${formatarMoeda(parcela)}</p>
        <p>Parcelamento sem juros.</p>
    `;
});


// ======================================
// 3. SIMULADOR DE INVESTIMENTOS
// ======================================

function simularInvestimento(inicial, aporte, taxa, meses) {

    let saldo = inicial;

    const taxaMensal = taxa / 100;

    // Estrutura de repetição FOR

    for (let i = 1; i <= meses; i++) {

        saldo = saldo * (1 + taxaMensal);

        // Aporte realizado ao final de cada mês

        saldo = saldo + aporte;
    }

    const totalInvestido = inicial + (aporte * meses);

    const rendimento = saldo - totalInvestido;

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimento: rendimento
    };
}

document.getElementById("form-investimento").addEventListener("submit", function(event) {

    event.preventDefault();

    const inicial = Number(document.getElementById("investimento-inicial").value);

    const aporte = Number(document.getElementById("aporte-mensal").value);

    const taxa = Number(document.getElementById("taxa-rendimento").value);

    const meses = Number(document.getElementById("periodo-investimento").value);

    const resultado = document.getElementById("resultado-investimento");

    if (!Number.isFinite(inicial) || inicial < 0 ||
        !Number.isFinite(aporte) || aporte < 0 ||
        !Number.isFinite(taxa) || taxa < 0 ||
        !Number.isInteger(meses) || meses <= 0) {

        resultado.textContent = "Confira os valores informados. Todos devem ser válidos.";

        return;
    }

    const simulacao = simularInvestimento(inicial, aporte, taxa, meses);

    resultado.innerHTML = `
        <p>Saldo final: ${formatarMoeda(simulacao.saldoFinal)}</p>
        <p>Total investido: ${formatarMoeda(simulacao.totalInvestido)}</p>
        <p>Rendimento obtido: ${formatarMoeda(simulacao.rendimento)}</p>
    `;
});


// ======================================
// 4. DIVISOR DE DESPESAS
// ======================================

// Array para armazenar as despesas

const despesas = [];


// Função para adicionar despesas

function adicionarDespesa(descricao, valor) {

    const despesa = {
        descricao: descricao,
        valor: valor
    };

    despesas.push(despesa);
}


// Função para percorrer as despesas
// utilizando DO...WHILE

function calcularTotalDespesas() {

    let total = 0;
    let indice = 0;

    if (despesas.length === 0) {
        return total;
    }

    do {

        total += despesas[indice].valor;

        indice++;

    } while (indice < despesas.length);

    return total;
}


// Função para apresentar as despesas na página

function atualizarListaDespesas() {

    const lista = document.getElementById("lista-despesas");

    lista.innerHTML = "";

    despesas.forEach(function(despesa, indice) {

        const item = document.createElement("li");

        const texto = document.createElement("span");

        texto.textContent = `${despesa.descricao}: ${formatarMoeda(despesa.valor)}`;

        const botaoRemover = document.createElement("button");

        botaoRemover.type = "button";
        botaoRemover.textContent = "Remover";

        botaoRemover.addEventListener("click", function() {

            despesas.splice(indice, 1);

            atualizarListaDespesas();

            document.getElementById("resultado-despesas").textContent = "";

        });

        item.appendChild(texto);

        item.appendChild(botaoRemover);

        lista.appendChild(item);

    });
}


// Evento para adicionar despesas

document.getElementById("form-despesas").addEventListener("submit", function(event) {

    event.preventDefault();

    const descricao = document.getElementById("descricao-despesa").value.trim();

    const valor = Number(document.getElementById("valor-despesa").value);

    const resultado = document.getElementById("resultado-despesas");

    if (descricao === "" || !Number.isFinite(valor) || valor <= 0) {

        resultado.textContent = "Informe uma descrição e um valor válido.";

        return;
    }

    adicionarDespesa(descricao, valor);

    atualizarListaDespesas();

    document.getElementById("form-despesas").reset();

    resultado.textContent = "Despesa adicionada com sucesso!";
});


// ======================================
// DIVIDIR DESPESAS ENTRE PARTICIPANTES
// ======================================

document.getElementById("dividir-despesas").addEventListener("click", function() {

    const quantidade = Number(document.getElementById("quantidade-pessoas").value);

    const resultado = document.getElementById("resultado-despesas");

    if (despesas.length === 0) {

        resultado.textContent = "Adicione pelo menos uma despesa.";

        return;
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {

        resultado.textContent = "Informe uma quantidade válida de pessoas.";

        return;
    }

    const total = calcularTotalDespesas();

    const valorPorPessoa = total / quantidade;

    resultado.innerHTML = `
        <p>Total das despesas: ${formatarMoeda(total)}</p>
        <p>Quantidade de pessoas: ${quantidade}</p>
        <p>Valor por pessoa: ${formatarMoeda(valorPorPessoa)}</p>
    `;

});


// ======================================
// FIM DO PROJETO
// ======================================

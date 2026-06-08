function calcular() {

    const tipo = document.getElementById("tipo").value;
    const cliente = document.getElementById("cliente").value;
    const email = document.getElementById("email").value;
    const capital = document.getElementById("capital").value;
    const taxa = document.getElementById("taxa").value;
    const tempo = document.getElementById("tempo").value;
    const aporte = document.getElementById("aporte").value;

    const erro = document.getElementById("erro");
    const resultado = document.getElementById("resultado");

    erro.textContent = "";
    resultado.innerHTML = "";

    if (!capital || !taxa || !tempo) {
        erro.textContent = "Preencha os campos obrigatórios!";
        return;
    }

    const c = parseFloat(capital);
    const i = parseFloat(taxa) / 100;
    const t = parseInt(tempo);
    const a = parseFloat(aporte || 0);

    if (t <= 0) {
        erro.textContent = "Tempo deve ser maior que zero!";
        return;
    }

    // INVESTIMENTO
    if (tipo === "investimento") {

        let montante;

        if (i === 0) {
            montante = c + (a * t);
        } else {
            montante =
                c * Math.pow(1 + i, t) +
                a * ((Math.pow(1 + i, t) - 1) / i);
        }

        const totalInvestido = c + (a * t);
        const totalJuros = montante - totalInvestido;

        resultado.innerHTML = `
            <p><strong>Total investido:</strong> 
            R$ ${totalInvestido.toFixed(2)}</p>

            <p><strong>Total em juros:</strong> 
            R$ ${totalJuros.toFixed(2)}</p>

            <p><strong>Valor final:</strong> 
            R$ ${montante.toFixed(2)}</p>
        `;

    }

    // EMPRÉSTIMO
    else {

        let parcela;
        let totalPago;

        if (i === 0) {
            parcela = c / t;
            totalPago = c;
        } else {

            parcela =
                (c * i) /
                (1 - Math.pow(1 + i, -t));

            totalPago = parcela * t;
        }

        const totalJuros = totalPago - c;

        resultado.innerHTML = `
            <p><strong>Valor da parcela:</strong> 
            R$ ${parcela.toFixed(2)}</p>

            <p><strong>Total em juros:</strong> 
            R$ ${totalJuros.toFixed(2)}</p>

            <p><strong>Total pago:</strong> 
            R$ ${totalPago.toFixed(2)}</p>
        `;
    }

    executarTestes(cliente, email);
}

// DUMMY

function validarCliente(cliente) {
    return cliente.nome !== "";
}

function testeDummy() {

    const clienteDummy = {
        nome: "Cliente Teste"
    };

    console.log("===== DUMMY TEST =====");

    if (validarCliente(clienteDummy)) {
        console.log("Dummy funcionando");
    } else {
        console.log("Dummy falhou");
    }
}

// STUB

function verificarPagamentoStub() {

    return false;
}

function testeStub() {

    console.log("===== STUB TEST =====");

    if (verificarPagamentoStub()) {
        console.log("Cliente pagou");
    } else {
        console.log("Cliente NÃO pagou");
    }
}

// ACESSO SIMULADO

function enviarEmailSimulado(email) {

    console.log(
        "Email enviado para " +
        (email || "cliente@email.com") +
        ": pagamento pendente."
    );
}

function testeAcessoSimulado(email) {

    console.log("===== ACESSO SIMULADO =====");

    if (!verificarPagamentoStub()) {
        enviarEmailSimulado(email);
    }
}

// FAKE TEST

function simularEmprestimoFake(valor, taxa, meses) {

    const i = taxa / 100;

    if (i === 0) {
        return valor / meses;
    }

    const parcela =
        (valor * i) /
        (1 - Math.pow(1 + i, -meses));

    return parcela;
}

function testeFake() {

    console.log("===== FAKE TEST =====");

    const parcela =
        simularEmprestimoFake(
            10000,
            2,
            12
        );

    console.log(
        "Parcela simulada: R$ " +
        parcela.toFixed(2)
    );
}

// EXECUTAR TESTES

function executarTestes(cliente, email) {

    console.log("================================");
    console.log("TESTES DE SOFTWARE EXECUTADOS");
    console.log("================================");

    testeDummy();
    testeStub();
    testeAcessoSimulado(email);
    testeFake();
}

/*
function gerarTicket() {
    const nomeRaw = document.getElementById('input-nome').value;
    const nomeLimpo = nomeRaw.toUpperCase().trim();
    const primeiroNome = nomeLimpo.split("")[0];
    const ultimoNome = nomeLimpo.split("")[nomeLimpo.length - 1];

    // Instanciar nosso objeto
    const dataAtual = new Date();

    const dataPrazo = new Date();
    dataPrazo.setDate(dataAtual.getDate() + 7);

    document.getElementById('out-nome').innerText =  nomeLimpo;
    document.getElementById('out-data').innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById('out-prazo').innerText = dataPrazo.toLocaleDateString('pt-BR');
    document.getElementById('ticket-resultado').style.display = 'block';
}
*/


function gerarTicket() {
    // Captura os valores dos campos
    const nomeRaw = document.getElementById('input-nome').value;
    const urgencia = document.getElementById('select-urgencia').value;

    // 1. Validação de String: Mínimo 3 caracteres
    if (nomeRaw.trim().length < 3) {
        alert("Erro: O nome deve ter pelo menos 3 caracteres.");
        return; // Interrompe a função se houver erro
    }

    // 2. Formatação: Primeiro e Último Nome
    const partesNome = nomeRaw.trim().split(" ");
    const primeiroNome = partesNome[0];
    const ultimoNome = partesNome[partesNome.length - 1];
    const nomeFormatado = `${primeiroNome} ${ultimoNome}`;

    // 3. Data Dinâmica e Lógica de Prazos
    const dataAtual = new Date();
    const dataPrazo = new Date();
    let diasAdicionais;

    // Define os dias com base na urgência selecionada
    if (urgencia === "Alta") {
        diasAdicionais = 2;
    } else if (urgencia === "Media") {
        diasAdicionais = 7;
    } else {
        diasAdicionais = 10;
    }

    dataPrazo.setDate(dataAtual.getDate() + diasAdicionais);

    // 4. Exibição dos resultados no HTML
    document.getElementById('out-nome').innerText = nomeFormatado.toUpperCase();
    document.getElementById('out-data').innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById('out-prazo').innerText = dataPrazo.toLocaleDateString('pt-BR');
    
    // Mostra a seção que estava escondida
    document.getElementById('ticket-resultado').style.display = 'block';
}
const express = require('express');
const app = express();

// O Render define a porta dinamicamente através de process.env.PORT
const PORT = process.env.PORT || 3000;

// Middleware para o Express conseguir ler o JSON enviado pelo ESP32
app.use(express.json());

// Variável na memória do servidor que controla o estado do LED
let ledStatus = true;

// Rota GET padrão (Útil para testar no navegador se a API está online)
app.get('/', (req, res) => {
    return res.status(200).json({ 
        status: "API Online no Render!", 
        ledStatusAtual: ledStatus 
    });
});

// Rota POST onde o ESP32 vai enviar o clique do botão
app.post('/evento-botao', (req, res) => {
    const { botaoPressionado } = req.body;

    console.log(`\n--- Nova Requisição do ESP32 ---`);
    console.log(`Dados recebidos:`, req.body);

    // Se o botão foi pressionado, mudamos o estado para false para desligar o LED
    if (botaoPressionado === true) {
        ledStatus = false;
        console.log(`[LOG] Estado alterado! ledStatus agora é: ${ledStatus}`);
    }

    // Retorna a resposta que o ESP32 está esperando para apagar o LED físico
    return res.status(200).json({
        mensagem: "Evento processado pelo Render com sucesso!",
        ledStatus: ledStatus
    });
});

// IMPORTANTE: Ouvir em '0.0.0.0' é obrigatório para o Render conseguir direcionar o tráfego da internet para a sua API
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor escutando na porta ${PORT}`);
});
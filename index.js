const express = require('express');
const path = require('path');
const fs = require('fs');
const { createFont } = require('./backend/server.js');

const app = express();
const port = 3000;

const fontPath = path.join(__dirname, 'backend', 'fonts', 'MinhaFonte.ttf');
const fontDir = path.dirname(fontPath);

// Rota para servir a fonte dinamicamente
app.get('/fonts/MinhaFonte.ttf', (req, res) => {
    try {
        // Se o arquivo da fonte não existir, cria e salva no disco.
        if (!fs.existsSync(fontPath)) {
            console.log('Arquivo da fonte não encontrado, gerando pela primeira vez...');
            // Garante que o diretório backend/fonts exista
            if (!fs.existsSync(fontDir)) {
                fs.mkdirSync(fontDir, { recursive: true });
            }
            const fontBuffer = createFont();
            fs.writeFileSync(fontPath, fontBuffer);
            console.log(`Fonte gerada e salva em: ${fontPath}`);
        } else {
            console.log(`Servindo a fonte a partir do arquivo: ${fontPath}`);
        }
        // Envia o arquivo que está no disco.
        res.sendFile(fontPath);
    } catch (e) {
        console.error('Erro ao gerar ou servir a fonte:', e);
        res.status(500).send('Erro ao gerar a fonte');
    }
});

// Servir os arquivos estáticos do frontend
const frontendPath = path.join(__dirname, 'frontend');
app.use(express.static(frontendPath));

app.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log('------------------------------------------------------------------');
    console.log(`Servidor iniciado! Acesse o frontend em: ${url}`);
    console.log('------------------------------------------------------------------');
});
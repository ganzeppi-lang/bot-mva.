const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Bot MVA Online!');
});

app.post('/webhook', (req, res) => {
    console.log('Mensagem recebida:', JSON.stringify(req.body, null, 2));
    res.status(200).send('EVENT_RECEIVED');
});

app.listen(process.env.PORT || 3000, () => {
    console.log('Servidor rodando!');
});

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Banco de dados em memória (simulação)
let itens = [
    { id: 1, nome: 'Item Exemplo 1', descricao: 'Descrição do item 1' },
    { id: 2, nome: 'Item Exemplo 2', descricao: 'Descrição do item 2' }
];

// 1. GET - Listar todos os registros
app.get('/api/itens', (req, res) => {
    res.json(itens);
});

// 2. POST - Criar um novo registro
app.post('/api/itens', (req, res) => {
    const { nome, descricao } = req.body;
    const novoItem = {
        id: itens.length > 0 ? itens[itens.length - 1].id + 1 : 1,
        nome,
        descricao
    };
    itens.push(novoItem);
    res.status(201).json(novoItem);
});

// 3. PUT - Atualizar um registro existente
app.put('/api/itens/:id', (req, res) => {
    const { id } = req.params;
    const { nome, descricao } = req.body;
    const index = itens.findIndex(i => i.id == id);

    if (index === -1) {
        return res.status(404).json({ mensagem: 'Item não encontrado' });
    }

    itens[index] = { id: Number(id), nome, descricao };
    res.json(itens[index]);
});

// 4. DELETE - Remover um registro
app.delete('/api/itens/:id', (req, res) => {
    const { id } = req.params;
    const index = itens.findIndex(i => i.id == id);

    if (index === -1) {
        return res.status(404).json({ mensagem: 'Item não encontrado' });
    }

    const itemRemovido = itens.splice(index, 1);
    res.json({ mensagem: 'Item removido com sucesso', item: itemRemovido[0] });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
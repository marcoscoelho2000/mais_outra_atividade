const express = require('express');
const path = require('path');
const app = express();

// Configura o EJS como motor de visualização
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Rota GET para a página inicial
app.get('/', (req, res) => {
  res.render('index', { titulo: 'Página Inicial' });
});

// Rota GET para a página Sobre
app.get('/sobre', (req, res) => {
  res.render('sobre', { titulo: 'Sobre o Projeto' });
});

// Rota GET para a página Contato
app.get('/contato', (req, res) => {
  res.render('contato', { titulo: 'Contato' });
});

// Define a porta (obrigatório usar process.env.PORT para o Render)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
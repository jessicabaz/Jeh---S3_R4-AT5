const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());

// Função para ler os livros
function lerLivros() {
  const data = fs.readFileSync('livros.json', 'utf-8');
  return JSON.parse(data);
}

// Função para salvar livros
function salvarLivros(livros) {
  fs.writeFileSync('livros.json', JSON.stringify(livros, null, 2));
}

// Rota POST para cadastrar novo livro
app.post('/livros', (req, res) => {
  const { titulo, autor, ano, quantidade } = req.body;

  if (!titulo || !autor || !ano || !quantidade) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios.' });
  }

  const livros = lerLivros();

  // Verifica se o livro já existe
  if (livros.find(l => l.titulo === titulo)) {
    return res.status(409).json({ erro: 'Livro já cadastrado.' });
  }

  const novoLivro = { titulo, autor, ano, quantidade };
  livros.push(novoLivro);
  salvarLivros(livros);

  res.status(201).json({ mensagem: 'Livro cadastrado com sucesso.', livro: novoLivro });
});

// Rota GET para listar todos os livros
app.get('/livros', (req, res) => {
  const livros = lerLivros();
  res.status(200).json(livros);
});

// Rota GET para buscar livro pelo título (path param)
app.get('/livros/:titulo', (req, res) => {
  const { titulo } = req.params;
  const livros = lerLivros();

  const livro = livros.find(l => l.titulo.toLowerCase() === titulo.toLowerCase());

  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado.' });
  }

  res.status(200).json(livro);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
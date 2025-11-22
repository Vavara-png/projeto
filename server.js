const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Conexão Atlas (troque usuario:SENHA pelo seu usuário e senha reais)
mongoose.connect('mongodb+srv://fernando:84161269@exemplo.xms1vf7.mongodb.net/')
  .then(() => console.log('✅ Conectado ao MongoDB Atlas com sucesso!'))
  .catch(err => console.error('❌ Erro na conexão com o MongoDB Atlas:', err));

// Modelo
const TarefaSchema = new mongoose.Schema({
  descricao: String,
  concluida: { type: Boolean, default: false }
});
const Tarefa = mongoose.model('Tarefa', TarefaSchema);

// Rotas
app.get('/tarefas', async (req, res) => {
  const tarefas = await Tarefa.find();
  res.json(tarefas);
});

app.post('/tarefas', async (req, res) => {
  const novaTarefa = new Tarefa({ descricao: req.body.descricao });
  await novaTarefa.save();
  res.json(novaTarefa);
});

app.put('/tarefas/:id', async (req, res) => {
  const tarefaAtualizada = await Tarefa.findByIdAndUpdate(
    req.params.id,
    { concluida: req.body.concluida },
    { new: true }
  );
  res.json(tarefaAtualizada);
});

app.delete('/tarefas/:id', async (req, res) => {
  await Tarefa.findByIdAndDelete(req.params.id);
  res.json({ mensagem: 'Tarefa excluída com sucesso!' });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});

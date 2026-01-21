const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
// Força o carregamento do .env da pasta onde o server.js está
require('dotenv').config({ path: path.resolve(__dirname, '.env') }); 

const app = express();
app.use(cors());
app.use(express.json());

// DEBUG: Remova esta linha após confirmar que funcionou
console.log("🔍 Verificando URL do Banco:", process.env.MONGO_URL ? "URL encontrada!" : "URL não encontrada no .env");

// 🛠️ CONFIGURAÇÃO DA CONEXÃO
const mongoURI = process.env.MONGO_URL; 

if (!mongoURI) {
    console.error('❌ ERRO: A variável MONGO_URL não foi encontrada!');
    console.log('Verifique se o arquivo .env está dentro da pasta backend e se o nome da variável está correto.');
    process.exit(1);
}

mongoose.connect(mongoURI)
  .then(() => console.log('✅ MongoDB Atlas Conectado (Universe-Pro)'))
  .catch(err => {
    console.error('❌ Erro de Conexão MongoDB Atlas:');
    console.error('Mensagem:', err.message);
  });

// Esquema para as Lives do Clã
const StreamerSchema = new mongoose.Schema({
  username: String,
  platform: { type: String, default: 'twitch' },
  isLive: { type: Boolean, default: false },
  title: String
});
const Streamer = mongoose.model('Streamer', StreamerSchema);

// Rota para o Frontend buscar quem está em Live agora
app.get('/api/contents/lives', async (req, res) => {
  try {
    const lives = await Streamer.find({ isLive: true });
    res.json(lives);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar lives" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor Universe-Pro rodando na porta ${PORT}`);
});
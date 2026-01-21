import React, { useState } from 'react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'produtos', label: 'Gerenciar Loja', icon: '🛒' },
    { id: 'calendario', label: 'Calendário/Torneios', icon: '📅' },
    { id: 'conteudos', label: 'Postar Conteúdos', icon: '🎬' },
    { id: 'recrutamento', label: 'Candidaturas', icon: '📝' },
    { id: 'usuarios', label: 'Membros do Clã', icon: '👥' },
  ];

  return (
    <div className="min-h-screen pt-20 flex bg-black">
      {/* SIDEBAR DE GESTÃO */}
      <aside className="w-64 bg-[#111827] border-r border-white/10 p-6 hidden md:block">
        <h2 className="text-[#00d1ff] font-bold text-xl mb-10 flex items-center gap-2">
          <span>🛡️</span> Admin Panel
        </h2>
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                activeTab === item.id 
                ? 'bg-[#3b82f6] text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* ÁREA DE CONTEÚDO DINÂMICO */}
      <main className="flex-1 p-8">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter">
              Gestão de <span className="texto-degrade">{activeTab}</span>
            </h1>
            <p className="text-gray-400">Bem-vinda de volta, Admin Mary Hunter.</p>
          </div>
          <div className="bg-green-500/10 text-green-500 px-4 py-1.5 rounded-full border border-green-500/20 text-sm font-bold animate-pulse">
            ● Servidor Ativo
          </div>
        </header>

        {/* CONTAINER DE STATUS RÁPIDO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <p className="text-gray-400 text-sm uppercase font-bold tracking-widest mb-1">Total Membros</p>
            <p className="text-3xl font-black">154</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <p className="text-gray-400 text-sm uppercase font-bold tracking-widest mb-1">Novas Inscrições</p>
            <p className="text-3xl font-black text-[#00d1ff]">12</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <p className="text-gray-400 text-sm uppercase font-bold tracking-widest mb-1">Vendas (Mês)</p>
            <p className="text-3xl font-black text-yellow-500">R$ 1.240</p>
          </div>
        </div>

        {/* ÁREA ONDE VÃO ENTRAR AS TABELAS E FORMULÁRIOS */}
        <div className="bg-[#111827]/50 border border-white/10 rounded-2xl h-96 flex flex-col items-center justify-center text-center p-10 backdrop-blur-sm">
          <div className="text-6xl mb-4 opacity-20 text-white">⚙️</div>
          <h3 className="text-xl font-bold mb-2">Módulo de {activeTab} em desenvolvimento</h3>
          <p className="text-gray-400 max-w-sm">
            Aqui você poderá adicionar, editar ou remover itens do banco de dados MongoDB em tempo real.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Admin;
import React from 'react';

const Recruitment = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 flex flex-col items-center px-4">
      
      {/* CABEÇALHO */}
      <div className="text-center mb-16">
        <h2 className="text-6xl md:text-7xl font-black mb-4">
          <span className="text-white">Junte-se ao </span>
          <span className="texto-degrade">Universe-Pro</span>
        </h2>
        <p className="text-gray-300 text-xl max-w-2xl mx-auto font-medium">
          Estamos sempre em busca de jogadores talentosos e dedicados. Preencha o formulário e mostre por que você merece fazer parte do nosso time!
        </p>
      </div>

      {/* CARDS DE REQUISITOS (ESTILO RECRUITMENT ORIGINAL) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-12">
        <div className="bg-[#111827]/50 border border-white/10 p-8 rounded-xl text-center backdrop-blur-sm">
          <div className="text-4xl mb-4">🏆</div>
          <h3 className="text-xl font-bold mb-2">Habilidade</h3>
          <p className="text-gray-400">Nível competitivo com experiência em torneios</p>
        </div>
        <div className="bg-[#111827]/50 border border-white/10 p-8 rounded-xl text-center backdrop-blur-sm">
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="text-xl font-bold mb-2">Dedicação</h3>
          <p className="text-gray-400">Disponibilidade para treinos regulares</p>
        </div>
        <div className="bg-[#111827]/50 border border-white/10 p-8 rounded-xl text-center backdrop-blur-sm">
          <div className="text-4xl mb-4">⚡</div>
          <h3 className="text-xl font-bold mb-2">Comunicação</h3>
          <p className="text-gray-400">Trabalho em equipe e boa comunicação</p>
        </div>
      </div>

      {/* FORMULÁRIO COMPLETO */}
      <div className="w-full max-w-4xl bg-[#111827]/80 border border-white/10 rounded-2xl p-8 md:p-12 backdrop-blur-md shadow-2xl">
        <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-6">
          <span className="text-3xl text-[#00d1ff]">👤</span>
          <div>
            <h3 className="text-2xl font-bold">Formulário de Recrutamento</h3>
            <p className="text-gray-400 text-sm">Todas as informações são confidenciais e serão usadas apenas para avaliação</p>
          </div>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm">Nome Completo *</label>
            <input type="text" placeholder="Seu nome" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm">Idade *</label>
            <input type="number" placeholder="18" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm">Email *</label>
            <input type="email" placeholder="seu@email.com" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm">Discord *</label>
            <input type="text" placeholder="Usuario#1234" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm">Jogo Principal *</label>
            <select className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition text-white">
              <option>Valorant</option>
              <option>CS:GO / CS2</option>
              <option>League of Legends</option>
              <option>Apex Legends</option>
              <option>Call of Duty</option>
              <option>Outros</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm">Função/Role *</label>
            <input type="text" placeholder="Ex: Atirador, Suporte, IGL" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" required />
          </div>

          {/* CAMPOS QUE FALTAVAM */}
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="font-bold text-sm">Disponibilidade *</label>
            <input type="text" placeholder="Ex: Segunda a Sexta, 19h às 23h" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" required />
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="font-bold text-sm">Experiência Competitiva *</label>
            <textarea rows="3" placeholder="Torneios, equipes anteriores, conquistas..." className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition resize-none" required></textarea>
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="font-bold text-sm">Por que quer fazer parte do Universe-Pro? *</label>
            <textarea rows="3" placeholder="Conte-nos suas motivações e objetivos" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition resize-none" required></textarea>
          </div>
          
          <button type="submit" className="botao-degrade md:col-span-2 py-4 rounded-xl font-bold text-black text-lg mt-4 hover:scale-[1.02] transition-transform">
            ENVIAR CANDIDATURA
          </button>
        </form>

        <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-center">
          <p className="text-gray-300 text-sm">
            <span className="text-yellow-500 font-bold uppercase tracking-wider">Atenção:</span> Analisamos todas as candidaturas cuidadosamente. O processo de seleção pode levar até 7 dias. Boa sorte!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Recruitment;
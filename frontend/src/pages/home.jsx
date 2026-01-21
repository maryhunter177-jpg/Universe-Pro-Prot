import React from 'react';

const Home = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 bg-transparent">
      <div className="mb-8 animate-fade-in">
        <img src="/logo-universe.png" alt="Logo" className="w-32 mx-auto mb-6" />
        <h1 className="text-5xl md:text-8xl font-black mb-4 tracking-tighter">
          Bem-vindo ao <span className="text-cyan-400">Universe-Pro</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          O clã que está redefinindo os limites do gaming competitivo. Junte-se aos melhores e faça história conosco.
        </p>
      </div>

      <div className="flex flex-wrap gap-4 justify-center">
        <button className="bg-cyan-500 text-black font-bold py-4 px-10 rounded-full hover:bg-cyan-400 hover:scale-105 transition-all shadow-[0_0_20px_rgba(34,211,238,0.5)]">
          Junte-se ao Clã
        </button>
        <button className="bg-transparent border border-gray-600 py-4 px-10 rounded-full hover:bg-white/10 transition-all text-white font-bold">
          Ver Conteúdos
        </button>
      </div>
    </div>
  );
};

export default Home;
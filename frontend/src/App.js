import React from 'react';
import { Routes, Route } from 'react-router-dom'; 
import './App.css';
import Navbar from './components/ui/Navbar'; 
import Products from './pages/Products'; 
import Recruitment from './pages/Recruitment'; 
import Login from './pages/Login'; 
import Cart from './pages/Cart';
import Admin from './pages/Admin'; 

const Home = () => {
  return (
    <main className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 z-10">
      <div className="max-w-6xl">
        <div className="mb-8">
          <img 
            src="/logo.png" 
            alt="Universe-Pro" 
            className="w-64 md:w-[480px] h-auto mx-auto logo-vibrante" 
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight hero-heading">
          <span className="text-white">Bem-vindo ao </span>
          <span className="texto-degrade">Universe-Pro</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
          O clã que está redefinindo os limites do gaming competitivo. Junte-se<br className="hidden md:block" /> aos melhores e faça história conosco.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-5">
        <button className="botao-degrade text-black text-lg font-bold py-3.5 px-10 rounded-md flex items-center justify-center gap-3">
          <span className="text-xl">👤</span> Junte-se ao Clã
        </button>
        
        <button className="bg-transparent border-2 border-[#00d1ff] text-[#00d1ff] text-lg font-bold py-3.5 px-10 rounded-md hover:bg-[#00d1ff]/10 transition-all flex items-center justify-center gap-3 backdrop-blur-sm shadow-[0_0_15px_rgba(0,209,255,0.2)]">
          <span className="text-xl">🎮</span> Conheça Nosso Conteúdo
        </button>
      </div>
    </main>
  );
};

const EmBreve = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <h2 className="text-2xl font-bold text-gray-500 uppercase tracking-widest animate-pulse">Em breve</h2>
  </div>
);

function App() {
  return (
    <div className="min-h-screen text-white font-sans relative overflow-x-hidden">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<Products />} />
        <Route path="/conteudos" element={<EmBreve />} />
        <Route path="/calendario" element={<EmBreve />} />
        <Route path="/recrutamento" element={<Recruitment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/carrinho" element={<Cart />} />
        <Route path="/admin" element={<Admin />} /> {/* Rota agora aponta para a página real */}
      </Routes>

      <footer className="fixed bottom-8 w-full flex justify-center z-50 pointer-events-none">
        <div className="bg-black/80 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 text-[12px] flex items-center gap-3 shadow-2xl pointer-events-auto">
          <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_8px_#eab308]"></span>
          <span className="text-white font-medium tracking-wider uppercase">
            Frontend Preview Only. Please wake servers to enable backend functionality.
          </span>
          <button className="ml-2 text-[#00d1ff] font-bold hover:underline">Wake up servers</button>
        </div>
      </footer>
    </div>
  );
}

export default App;
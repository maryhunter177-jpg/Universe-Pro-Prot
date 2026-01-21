import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black/40 border-t border-white/5 pt-16 pb-8 px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* SOBRE */}
        <div className="col-span-1 md:col-span-1">
          <img src="/logo.png" alt="Universe-Pro" className="h-12 mb-6" />
          <p className="text-gray-400 text-sm leading-relaxed">
            Universe-Pro é um clã profissional de gaming dedicado à excelência competitiva. Junte-se a nós na jornada rumo ao topo!
          </p>
        </div>

        {/* LINKS RÁPIDOS */}
        <div>
          <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
          <ul className="flex flex-col gap-4 text-gray-400 text-sm">
            <li><Link to="/produtos" className="hover:text-[#00d1ff] transition">Produtos</Link></li>
            <li><Link to="/conteudos" className="hover:text-[#00d1ff] transition">Conteúdos</Link></li>
            <li><Link to="/calendario" className="hover:text-[#00d1ff] transition">Calendário</Link></li>
          </ul>
        </div>

        {/* NOSSO JOGO */}
        <div>
          <h4 className="text-white font-bold mb-6">Nosso Jogo</h4>
          <ul className="flex flex-col gap-4 text-gray-400 text-sm">
            <li><Link to="/recrutamento" className="hover:text-[#00d1ff] transition">Recrutamento</Link></li>
          </ul>
        </div>

        {/* REDES SOCIAIS */}
        <div>
          <h4 className="text-white font-bold mb-6">Redes Sociais</h4>
          <div className="flex gap-4 text-2xl">
            <a href="#" className="hover:text-[#00d1ff] transition">📸</a>
            <a href="#" className="hover:text-[#00d1ff] transition">🐦</a>
            <a href="#" className="hover:text-[#00d1ff] transition">🎥</a>
            <a href="#" className="hover:text-[#00d1ff] transition">🎮</a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-xs">
        © 2025 Universe-Pro. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default Footer;
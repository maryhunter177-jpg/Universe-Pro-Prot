import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? "text-[#00d1ff]" : "text-white hover:text-[#00d1ff]";

  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-black/20 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
      
      {/* Logotipo */}
      <div className="flex items-center">
        <Link to="/">
          <img src="/logo.png" alt="Universe-Pro" className="h-10 hover:opacity-80 transition" />
        </Link>
      </div>

      {/* Links de Navegação */}
      <div className="hidden md:flex space-x-8 items-center text-[15px] font-medium">
        <Link to="/" className={`${isActive('/')} transition`}>Início</Link>
        <Link to="/produtos" className={`${isActive('/produtos')} transition`}>Produtos</Link>
        <Link to="/conteudos" className={`${isActive('/conteudos')} transition`}>Conteúdos</Link>
        <Link to="/calendario" className={`${isActive('/calendario')} transition`}>Calendário</Link>
        <Link to="/recrutamento" className={`${isActive('/recrutamento')} transition`}>Recrutamento</Link>
      </div>

      {/* Lado Direito: Carrinho e Login */}
      <div className="flex items-center gap-6">
        <Link to="/carrinho" className="text-white hover:text-[#00d1ff] transition text-xl">
          🛒
        </Link>
        <Link to="/login" className="border border-[#00d1ff] text-[#00d1ff] px-5 py-1.5 rounded-md text-sm font-semibold hover:bg-[#00d1ff] hover:text-black transition duration-300">
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
import React from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
  return (
    <div className="min-h-screen pt-32 pb-12 flex flex-col items-center px-4">
      
      <div className="text-center mb-16">
        <h2 className="text-6xl md:text-7xl font-black mb-4">
          <span className="text-white">Seu </span>
          <span className="texto-degrade">Carrinho</span>
        </h2>
        <p className="text-gray-300 text-xl max-w-2xl mx-auto font-medium">
          Gerencie seus itens selecionados.
        </p>
      </div>

      <div className="relative w-full max-w-4xl flex justify-center">
        
        <div className="overlay-obras">
          <div className="placa-alerta animate-pulse">
            🚧 EM OBRAS 🚧
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-20 opacity-20 pointer-events-none w-full bg-[#111827]/50 border border-white/10 rounded-2xl">
          <div className="text-8xl mb-6">🛒</div>
          <h3 className="text-3xl font-bold mb-2 text-white">Seu carrinho está vazio</h3>
          <p className="text-gray-400">Adicione produtos incríveis da loja Universe-Pro!</p>
        </div>
      </div>

      <div className="mt-12">
        <Link to="/" className="text-[#00d1ff] hover:underline flex items-center gap-2 font-bold">
          ← Voltar para o início
        </Link>
      </div>
    </div>
  );
};

export default Cart;
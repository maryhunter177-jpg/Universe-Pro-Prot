import React from 'react';

const Products = () => {
  return (
    <div className="min-h-screen pt-32 pb-12 flex flex-col items-center px-4">
      
      {/* TÍTULO DA LOJA */}
      <div className="text-center mb-16">
        <h2 className="text-6xl md:text-7xl font-black mb-4">
          <span className="text-white">Loja </span>
          <span className="texto-degrade">Universe-Pro</span>
        </h2>
        <p className="text-gray-300 text-xl max-w-2xl mx-auto font-medium">
          Produtos oficiais do clã. Vista a camisa e mostre sua paixão!
        </p>
      </div>

      {/* VITRINE COM A PLACA DE OBRAS */}
      <div className="relative w-full max-w-6xl flex justify-center">
        
        {/* PLACA CENTRALIZADA */}
        <div className="overlay-obras">
          <div className="placa-alerta animate-pulse">
            🚧 EM OBRAS 🚧
          </div>
        </div>

        {/* PRODUTOS NO FUNDO (OPACIDADE BAIXA) */}
        <div className="grid-loja opacity-20 pointer-events-none">
          <div className="card-produto">
            <div className="w-full h-72 bg-white/10 rounded-lg mb-4 flex items-center justify-center text-5xl">👕</div>
            <h3 className="text-xl font-bold mb-2">Camiseta Universe-Pro</h3>
            <p className="text-[#00d1ff] font-bold text-2xl">R$ 89,90</p>
            <button className="botao-degrade w-full mt-4 py-2 rounded font-bold text-black uppercase">Adicionar</button>
          </div>

          <div className="card-produto">
            <div className="w-full h-72 bg-white/10 rounded-lg mb-4 flex items-center justify-center text-5xl">🧢</div>
            <h3 className="text-xl font-bold mb-2">Boné Universe-Pro</h3>
            <p className="text-[#00d1ff] font-bold text-2xl">R$ 59,90</p>
            <button className="botao-degrade w-full mt-4 py-2 rounded font-bold text-black uppercase">Adicionar</button>
          </div>

          <div className="card-produto">
            <div className="w-full h-72 bg-white/10 rounded-lg mb-4 flex items-center justify-center text-5xl">🖱️</div>
            <h3 className="text-xl font-bold mb-2">Mousepad Pro XL</h3>
            <p className="text-[#00d1ff] font-bold text-2xl">R$ 129,90</p>
            <button className="botao-degrade w-full mt-4 py-2 rounded font-bold text-black uppercase">Adicionar</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
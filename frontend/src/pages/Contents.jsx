import React, { useState, useEffect } from 'react';

const Contents = () => {
  const [lives, setLives] = useState([]);

  // Busca as lives do seu novo backend Node.js
  useEffect(() => {
    fetch('http://localhost:5000/api/contents/lives')
      .then(res => res.json())
      .then(data => setLives(data));
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">Conteúdos do <span className="text-cyan-400">Clã</span></h1>
      
      {/* Seção de Lives */}
      <section className="mb-12">
        <h2 className="text-2xl mb-6 flex items-center gap-2">
          <span className="w-3 h-3 bg-red-600 rounded-full animate-ping"></span> Ao Vivo Agora
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {lives.length > 0 ? lives.map(live => (
            <div key={live._id} className="bg-gray-900 rounded-lg overflow-hidden border border-white/10">
              <div className="aspect-video bg-black flex items-center justify-center">
                <p className="text-gray-500 italic">Player da {live.platform} aqui</p>
              </div>
              <div className="p-4">
                <h3 className="font-bold">{live.username}</h3>
                <p className="text-sm text-gray-400">{live.title}</p>
              </div>
            </div>
          )) : (
            <p className="text-gray-500 italic">Nenhum streamer online no momento.</p>
          )}
        </div>
      </section>

      {/* Seção de Vídeos (YouTube) */}
      <section>
        <h2 className="text-2xl mb-6">Últimos Vídeos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Aqui você pode mapear vídeos do seu mockData */}
           <div className="aspect-video bg-gray-800 rounded-xl flex items-center justify-center">
             <p>Vídeo Destaque (Rick Astley Example)</p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Contents;
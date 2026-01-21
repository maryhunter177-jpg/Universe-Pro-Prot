import React from 'react';

const Calendar = () => {
  return (
    <div className="p-8 min-h-[80vh] flex flex-col items-center justify-center">
      <div className="bg-gray-900/40 p-12 rounded-3xl border border-white/5 text-center max-w-2xl backdrop-blur-md">
        <div className="text-6xl mb-6 opacity-50">📅</div>
        <h1 className="text-4xl font-bold mb-4 text-white">Calendário de <span className="text-cyan-400">Eventos</span></h1>
        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
          Prepare-se para a ação. Em breve você poderá acompanhar aqui as datas de torneios, 
          seletivas de recrutamento e as próximas lives do clã.
        </p>
        <div className="flex flex-col gap-3 items-center">
          <div className="bg-white/5 w-full py-4 px-6 rounded-xl border border-white/10 flex justify-between items-center opacity-50">
             <span className="text-sm font-mono text-cyan-400">PRÓXIMO EVENTO</span>
             <span className="text-gray-500 italic">A definir...</span>
          </div>
          <button className="mt-4 text-cyan-400 hover:text-white transition-all text-sm font-bold uppercase tracking-widest">
            + Adicionar ao meu Google Calendar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
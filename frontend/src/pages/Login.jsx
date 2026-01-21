import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 pt-10">
      
      <div className="mb-4">
        <img 
          src="/logo.png" 
          alt="Universe-Pro" 
          className="w-[300px] md:w-[400px] h-auto mx-auto logo-vibrante drop-shadow-[0_0_25px_rgba(0,209,255,0.2)]" 
        />
      </div>

      <div className="w-full max-w-md bg-[#111827]/80 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl">
        
        <div className="flex border-b border-white/10">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 font-bold transition ${isLogin ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 font-bold transition ${!isLogin ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
          >
            Cadastrar
          </button>
        </div>

        <div className="p-8">
          <h3 className="text-2xl font-bold mb-2">
            {isLogin ? 'Bem-vindo de volta' : 'Criar conta'}
          </h3>
          <p className="text-gray-400 text-sm mb-8">
            {isLogin ? 'Acesse sua conta Universe-Pro' : 'Junte-se à comunidade Universe-Pro'}
          </p>

          <form className="flex flex-col gap-5">
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Nome</label>
                <input type="text" placeholder="Seu nome" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" />
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Email</label>
              <input type="email" placeholder="seu@email.com" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Senha</label>
              <input type="password" placeholder="********" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" />
            </div>

            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Confirmar Senha</label>
                <input type="password" placeholder="********" className="bg-black/40 border border-white/10 p-3 rounded-lg focus:border-[#00d1ff] outline-none transition" />
              </div>
            )}

            <button type="submit" className="bg-[#3b82f6] hover:bg-[#2563eb] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 mt-2 transition-colors">
              {isLogin ? "Entrar" : "Criar Conta"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/" className="text-[#00d1ff] text-sm hover:underline">Voltar ao início</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
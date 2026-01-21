import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// Importante: Importar o BrowserRouter
import { BrowserRouter } from 'react-router-dom'; 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* Envolvemos o App com o BrowserRouter para os Links funcionarem */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
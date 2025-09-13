// src/App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PaginaInicial from './pages/PaginaInicial';
import DetalhesEstacao from './pages/DetalhesEstacao';

function App() {
  return (
    // O BrowserRouter é o componente que ativa o roteamento na nossa aplicação.
    <BrowserRouter>
      {/* O Routes agrupa as diferentes rotas. */}
      <Routes>
        {/* Cada Route define uma correspondência entre uma URL (path) e um componente (element). */}
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/estacao/:codigo" element={<DetalhesEstacao />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
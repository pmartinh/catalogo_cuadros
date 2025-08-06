// src/App.jsx
import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import UploadForm from './components/UploadForm';
import CatalogoGrid from './components/CatalogoGrid';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [tab, setTab] = useState('upload');

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  if (!token) {
    return <LoginForm onLogin={setToken} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="flex justify-between items-center bg-blue-600 text-white p-4">
        <h1 className="text-xl font-bold">Catálogo de Cuadros</h1>
        <button onClick={handleLogout} className="bg-red-500 px-4 py-1 rounded">Salir</button>
      </header>

      <nav className="flex justify-center space-x-4 bg-white shadow p-4">
        <button
          onClick={() => setTab('upload')}
          className={`px-4 py-2 rounded ${tab === 'upload' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Subir Cuadro
        </button>
        <button
          onClick={() => setTab('catalog')}
          className={`px-4 py-2 rounded ${tab === 'catalog' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Catálogo
        </button>
      </nav>

      <main className="p-4">
        {tab === 'upload' && <UploadForm token={token} />}
        {tab === 'catalog' && <CatalogoGrid token={token} />}
      </main>
    </div>
  );
}

export default App;



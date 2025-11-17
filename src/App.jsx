import React from 'react';
import Navbar from './components/Navbar.jsx';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import PersonajesPage from './pages/PersonajesPage.jsx';
import PeliculasPage from './pages/PeliculasPage.jsx';
import NavesPage from './pages/NavesPage.jsx';
import PersonajeDetailPage from './pages/PersonajeDetailPage.jsx';
import PeliculaDetailPage from './pages/PeliculaDetailPage.jsx';
import NaveDetailPage from './pages/NaveDetailPage.jsx';

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={ <HomePage /> } />
        {}
        <Route path="/personajes/:id" element={ <PersonajeDetailPage /> } />
        <Route path="/personajes" element={ <PersonajesPage /> } />
        {}
        <Route path="/peliculas/:id" element={ <PeliculaDetailPage /> } />
        <Route path="/peliculas" element={ <PeliculasPage /> } />
        {}
        {}
        <Route path="/naves/:id" element={ <NaveDetailPage /> } />
        <Route path="/naves" element={ <NavesPage /> } />
        
      </Routes>

    </div>
  );
}

export default App; 
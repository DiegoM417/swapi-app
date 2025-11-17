import React from 'react';
import { Link } from 'react-router-dom';
function Navbar() {
  return (
    <nav style={{ padding: '1rem', backgroundColor: '#eee' }}>
      <Link to="/" style={{ marginRight: '1rem' }}>
        Inicio
      </Link>
      <Link to="/personajes" style={{ marginRight: '1rem' }}>
        Personajes
      </Link>
      <Link to="/peliculas" style={{ marginRight: '1rem' }}>
        Películas
      </Link>
      <Link to="/naves" style={{ marginRight: '1rem' }}>
        Naves Estelares
      </Link>
    </nav>
  );
}

export default Navbar;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function getIdFromUrl(url) {
  if (!url) {
    return null; 
  }
  const parts = url.split('/');
  return parts[parts.length - 2];
}

function PersonajesPage() {
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [pageUrl, setPageUrl] = useState('https://swapi.dev/api/people/');
  const [nextUrl, setNextUrl] = useState(null);
  const [prevUrl, setPrevUrl] = useState(null);

  useEffect(() => {
    async function fetchPersonajes() {
      setCargando(true); 
      
      try {
        const response = await fetch(pageUrl); 
        const data = await response.json();
        
        setPersonajes(data.results);
        setNextUrl(data.next);
        setPrevUrl(data.previous);
      } catch (error) {
        console.error("Error al traer los personajes:", error);
      } finally {
        setCargando(false);
      }
    }

    fetchPersonajes();
  }, [pageUrl]);

  function irPaginaSiguiente() {
    setPageUrl(nextUrl);
  }

  function irPaginaAnterior() {
    setPageUrl(prevUrl);
  }

  if (cargando) {
    return (
      <div>
        <h1>Cargando personajes...</h1>
        <p>Por favor espera un momento.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Personajes de Star Wars</h1>
      <ul>
        {personajes.map((personaje) => {
          const id = getIdFromUrl(personaje.url);
          if (!id) {
            return <li key={personaje.name}>{personaje.name} (info no disponible)</li>;
          }
          return (
            <li key={personaje.url}> 
              <Link to={`/personajes/${id}`}>
                {personaje.name}
              </Link>
            </li>
          );
        })}
      </ul>

      <hr />
      <div style={{ marginTop: '20px' }}>
        <button onClick={irPaginaAnterior} disabled={!prevUrl}>
          Anterior
        </button>
        
        <button onClick={irPaginaSiguiente} disabled={!nextUrl} style={{ marginLeft: '10px' }}>
          Siguiente 
        </button>
      </div>
    </div>
  );
}

export default PersonajesPage;
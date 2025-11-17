import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function getIdFromUrl(url) {
  if (!url) {
    return null; 
  }
  const parts = url.split('/');
  return parts[parts.length - 2];
}

function NavesPage() {
  const [naves, setNaves] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [pageUrl, setPageUrl] = useState('https://swapi.dev/api/starships/');
  const [nextUrl, setNextUrl] = useState(null);
  const [prevUrl, setPrevUrl] = useState(null);

  useEffect(() => {
    async function fetchNaves() {
      setCargando(true);
      try {
        const response = await fetch(pageUrl);
        const data = await response.json();
        setNaves(data.results);
        setNextUrl(data.next);
        setPrevUrl(data.previous);
      } catch (error) {
        console.error("Hubo un error:", error);
      } finally {
        setCargando(false);
      }
    }
    fetchNaves();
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
        <h1>Cargando naves...</h1>
        <p>Por favor espera un momento.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Naves Estelares de Star Wars</h1>
      <ul>
        {naves.map((nave) => {
          const id = getIdFromUrl(nave.url);

          if (!id) {
            return <li key={nave.name}>{nave.name} (info no disponible)</li>;
          }

          return (
            <li key={nave.url}> 
              <Link to={`/naves/${id}`}>
                {nave.name}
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

export default NavesPage;
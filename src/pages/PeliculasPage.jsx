import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function getIdFromUrl(url) {
  if (!url) {
    return null; 
  }
  const parts = url.split('/');
  return parts[parts.length - 2];
}

function PeliculasPage() {
  const [peliculas, setPeliculas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [pageUrl, setPageUrl] = useState('https://swapi.dev/api/films/');
  const [nextUrl, setNextUrl] = useState(null);
  const [prevUrl, setPrevUrl] = useState(null);

  useEffect(() => {
    async function fetchPeliculas() {
      setCargando(true);
      try {
        const response = await fetch(pageUrl);
        const data = await response.json();
        setPeliculas(data.results);
        setNextUrl(data.next);
        setPrevUrl(data.previous);
      } catch (error) {
        console.error("Hubo un error:", error);
      } finally {
        setCargando(false);
      }
    }

    fetchPeliculas();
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
        <h1>Cargando películas...</h1>
        <p>Por favor espera un momento.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Películas de Star Wars</h1>
      <ul>
        {peliculas.map((pelicula) => {
          const id = getIdFromUrl(pelicula.url);
          if (!id) {
            return <li key={pelicula.title}>{pelicula.title} (info no disponible)</li>;
          }
          return (
            <li key={pelicula.url}> 
              <Link to={`/peliculas/${id}`}>
                {pelicula.title}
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

export default PeliculasPage;
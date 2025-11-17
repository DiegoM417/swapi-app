import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function getIdFromUrl(url) {
  if (!url) {
    return null; 
  }
  const parts = url.split('/');
  return parts[parts.length - 2];
}

function PeliculaDetailPage() {
  const params = useParams();
  const [pelicula, setPelicula] = useState(null);
  const [cargando, setCargando] = useState(true);

  const [personajes, setPersonajes] = useState([]);
  const [cargandoPersonajes, setCargandoPersonajes] = useState(true);

  useEffect(() => {
    async function fetchPelicula() {
      setCargando(true);
      setCargandoPersonajes(true);
      setPersonajes([]);

      try {
        const response = await fetch(`https://swapi.dev/api/films/${params.id}/`);
        const data = await response.json();
        setPelicula(data);
      } catch (error) {
        console.error("Error al traer la película:", error);
      } finally {
        setCargando(false);
      }
    }
    fetchPelicula();
  }, [params.id]);

  useEffect(() => {
    if (!pelicula) {
      return;
    }

    async function fetchPersonajes() {
      try {
        const promesas = pelicula.characters.map(url => 
          fetch(url).then(res => res.json())
        );
        
        const personajesData = await Promise.all(promesas);
        setPersonajes(personajesData);
      } catch (error) {
        console.error("Error al traer los personajes de la película:", error);
      } finally {
        setCargandoPersonajes(false);
      }
    }

    fetchPersonajes();
  }, [pelicula]);

  if (cargando) {
    return <h1>Cargando detalle de la película...</h1>;
  }

  if (!pelicula) {
    return <h1>Error al cargar la película.</h1>;
  }

  return (
    <div>
      <h1>{pelicula.title}</h1>
      <p><strong>Director:</strong> {pelicula.director}</p>
      <p><strong>Productor:</strong> {pelicula.producer}</p>
      <p><strong>Fecha de estreno:</strong> {pelicula.release_date}</p>
      
      <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '1.1em' }}>
        {pelicula.opening_crawl}
      </pre>

      <hr />

      <h3>Personajes que aparecen:</h3>
      {cargandoPersonajes ? (
        <p>Cargando personajes...</p>
      ) : (
        <ul>
          {personajes.map((personaje) => {
            const id = getIdFromUrl(personaje.url);
            if (!id) {
              return <li key={personaje.url}>{personaje.name}</li>;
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
      )}
    </div>
  );
}

export default PeliculaDetailPage;
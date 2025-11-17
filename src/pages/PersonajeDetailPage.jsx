import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function getIdFromUrl(url) {
  if (!url) {
    return null; 
  }
  const parts = url.split('/');
  return parts[parts.length - 2];
}

function PersonajeDetailPage() {
  const params = useParams();
  const [personaje, setPersonaje] = useState(null);
  const [cargando, setCargando] = useState(true);
  
  const [peliculas, setPeliculas] = useState([]);
  const [cargandoPeliculas, setCargandoPeliculas] = useState(false);

  useEffect(() => {
    async function fetchPersonaje() {
      setCargando(true);
      setCargandoPeliculas(true);
      setPeliculas([]);
      
      try {
        const response = await fetch(`https://swapi.dev/api/people/${params.id}/`);
        const data = await response.json();
        setPersonaje(data);
      } catch (error) {
        console.error("Error al traer el personaje:", error);
      } finally {
        setCargando(false);
      }
    }

    fetchPersonaje();
  }, [params.id]);

  useEffect(() => {
    if (!personaje) {
      return;
    }

    async function fetchPeliculas() {
      try {
        const promesas = personaje.films.map(url => 
          fetch(url).then(res => res.json())
        );
        
        const peliculasData = await Promise.all(promesas);
        setPeliculas(peliculasData);
      } catch (error) {
        console.error("Error al traer las películas del personaje:", error);
      } finally {
        setCargandoPeliculas(false);
      }
    }

    fetchPeliculas();
  }, [personaje]);

  if (cargando) {
    return <h1>Cargando detalle del personaje...</h1>;
  }

  if (!personaje) {
    return <h1>Error al cargar el personaje.</h1>;
  }

  return (
    <div>
      <h1>{personaje.name}</h1>
      <p><strong>Altura:</strong> {personaje.height} cm</p>
      <p><strong>Peso:</strong> {personaje.mass} kg</p>
      <p><strong>Color de Pelo:</strong> {personaje.hair_color}</p>
      <p><strong>Color de Piel:</strong> {personaje.skin_color}</p>
      <p><strong>Año de Nacimiento:</strong> {personaje.birth_year}</p>
      <p><strong>Género:</strong> {personaje.gender}</p>
      
      <hr />
      
      <h3>Aparece en las películas:</h3>
      {cargandoPeliculas ? (
        <p>Cargando películas...</p>
      ) : (
        <ul>
          {peliculas.map((pelicula) => {
            const id = getIdFromUrl(pelicula.url);
            if (!id) {
              return <li key={pelicula.url}>{pelicula.title}</li>;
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
      )}
    </div>
  );
}

export default PersonajeDetailPage;
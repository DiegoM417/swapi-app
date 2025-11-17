import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function getIdFromUrl(url) {
  if (!url) {
    return null; 
  }
  const parts = url.split('/');
  return parts[parts.length - 2];
}

function NaveDetailPage() {
  const params = useParams();
  const [nave, setNave] = useState(null); 
  const [cargando, setCargando] = useState(true); 

  const [pilots, setPilots] = useState([]);
  const [cargandoPilots, setCargandoPilots] = useState(true);
  const [films, setFilms] = useState([]);
  const [cargandoFilms, setCargandoFilms] = useState(true);

  useEffect(() => {
    async function fetchNave() {
      setCargando(true);
      setPilots([]);
      setFilms([]);
      setCargandoPilots(true);
      setCargandoFilms(true);

      try {
        const response = await fetch(`https://swapi.dev/api/starships/${params.id}/`);
        const data = await response.json();
        setNave(data); 
      } catch (error) {
        console.error("Error al traer la nave:", error);
      } finally {
        setCargando(false); 
      }
    }
    fetchNave(); 
  }, [params.id]); 

  useEffect(() => {
    if (!nave) {
      return;
    }

    async function fetchPilots() {
      if (nave.pilots.length === 0) {
        setCargandoPilots(false);
        return;
      }
      try {
        const promesas = nave.pilots.map(url => 
          fetch(url).then(res => res.json())
        );
        const data = await Promise.all(promesas);
        setPilots(data);
      } catch (error) {
        console.error("Error al traer los pilotos:", error);
      } finally {
        setCargandoPilots(false);
      }
    }

    async function fetchFilms() {
      if (nave.films.length === 0) {
        setCargandoFilms(false);
        return;
      }
      try {
        const promesas = nave.films.map(url => 
          fetch(url).then(res => res.json())
        );
        const data = await Promise.all(promesas);
        setFilms(data);
      } catch (error)
      {
        console.error("Error al traer las películas:", error);
      } finally {
        setCargandoFilms(false);
      }
    }

    fetchPilots();
    fetchFilms();
  }, [nave]);

  if (cargando) {
    return <h1>Cargando detalle de la nave...</h1>;
  }

  if (!nave) {
    return <h1>Error al cargar la nave.</h1>;
  }

  return (
    <div>
      <h1>{nave.name}</h1>
      <p><strong>Modelo:</strong> {nave.model}</p>
      <p><strong>Fabricante:</strong> {nave.manufacturer}</p>
      <p><strong>Costo (en créditos):</strong> {nave.cost_in_credits}</p>
      <p><strong>Tripulación:</strong> {nave.crew}</p>
      <p><strong>Pasajeros:</strong> {nave.passengers}</p>
      <p><strong>Clase de Nave:</strong> {nave.starship_class}</p>

      <hr />
      
      <h3>Pilotos:</h3>
      {cargandoPilots ? (
        <p>Cargando pilotos...</p>
      ) : pilots.length === 0 ? (
        <p>Esta nave no tiene pilotos registrados.</p>
      ) : (
        <ul>
          {pilots.map((piloto) => {
            const id = getIdFromUrl(piloto.url);
            return (
              <li key={piloto.url}>
                <Link to={`/personajes/${id}`}>
                  {piloto.name}
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <hr />
      
      <h3>Películas en las que aparece:</h3>
      {cargandoFilms ? (
        <p>Cargando películas...</p>
      ) : films.length === 0 ? (
        <p>No apareció en películas.</p>
      ) : (
        <ul>
          {films.map((pelicula) => {
            const id = getIdFromUrl(pelicula.url);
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

export default NaveDetailPage;
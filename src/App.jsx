import React, { useState, useEffect } from 'react';
import './App.css';
import LoginForm from './components/LoginForm';

function App() {
  const [userToken, setUserToken] = useState(null);
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);

  const API_KEY = '0608e11d41725a18abdee75bcdd9177e';

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) setUserToken(savedToken);
  }, []);

  const handleSearchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=es`);
      if (!response.ok) throw new Error('Ciudad no encontrada');
      
      const data = await response.json();
      setWeatherData({
        name: data.name,
        country: data.sys.country,
        temp: Math.round(data.main.temp),
        description: data.weather[0].description
      });
    } catch (err) {
      alert("No se pudo obtener el clima. Verifica el nombre de la ciudad.");
    }
  };

  return (
    <div className="app-container">
      {!userToken ? (
        <div className="login-container">
          <LoginForm onLoginSuccess={(jwt) => setUserToken(jwt)} />
        </div>
      ) : (
        <div className="weather-card">
          <h1>Consultar Clima</h1>
          <form onSubmit={handleSearchWeather} className="search-form">
            <input 
              value={city} 
              onChange={(e) => setCity(e.target.value)} 
              placeholder="Escribe una ciudad..." 
            />
            <button type="submit">Buscar</button>
          </form>

          {weatherData && (
            <div className="weather-result">
              <h2>{weatherData.name}, {weatherData.country}</h2>
              <p>{weatherData.description}</p>
              <div className="temp-display">{weatherData.temp}°C</div>
            </div>
          )}
          
          <button 
            className="logout-btn" 
            onClick={() => { localStorage.removeItem('token'); setUserToken(null); }}
          >
            Cerrar Sesión
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
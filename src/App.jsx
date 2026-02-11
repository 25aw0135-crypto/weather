import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("Tokyo"); 

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ja`
        );
        const data = await response.json();
        setWeatherData(data);
        setLoading(false);
      } catch (error) {
        console.error("データの取得に失敗しました", error);
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]); 

  if (loading) return <div className="loading">読み込み中...</div>;
  if (!weatherData) return <div>エラーが発生しました</div>;

  const weatherClass = weatherData.weather[0].main.toLowerCase();

  return (
    <div className={`app-container ${weatherClass}`}>
      <div className="main-card">
        {}
        <select value={city} onChange={(e) => setCity(e.target.value)} className="city-select">
          <option value="Tokyo">東京</option>
          <option value="Osaka">大阪</option>
          <option value="Hyogo">兵庫</option>
        </select>

        <h1>{weatherData.name}の天気</h1>
        <p className="weather-status">{weatherData.weather[0].description}</p>
        <p className="temp">{Math.round(weatherData.main.temp)}°C</p>
        
        <div className="details">
          <span>湿度: {weatherData.main.humidity}%</span>
          <span> / </span>
          <span>風速: {weatherData.wind.speed}m/s</span>
        </div>
      </div>
    </div>
  );
}

export default App
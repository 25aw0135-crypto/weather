import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecasts, setForecasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cityCode, setCityCode] = useState("130000"); 

  useEffect(() => {
    const fetchJMAWeather = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://www.jma.go.jp/bosai/forecast/data/forecast/${cityCode}.json`
        );
        const data = await response.json();
        
        const timeDefines = data[0].timeSeries[0].timeDefines;
        const areaData = data[0].timeSeries[0].areas[0]; // ここは areaData
        const temps = data[0].timeSeries[2].areas[0]; 

        setWeatherData({
          name: areaData.area.name,
          status: areaData.weathers[0], 
          temp: temps.temps[0], 
          weatherCode: areaData.weatherCodes[0] 
        });

        const nextForecast = timeDefines.map((time, index) => ({
          time: new Date(time).toLocaleDateString('ja-JP', { day: 'numeric', weekday: 'short' }),
          status: areaData.weathers[index], // areaData に修正
          code: areaData.weatherCodes[index] // areaData に修正
        }));
        setForecasts(nextForecast);

        setLoading(false);
      } catch (error) {
        console.error("気象庁データの取得失敗", error);
        setLoading(false);
      }
    };

    fetchJMAWeather();
  }, [cityCode]);

  if (loading) return <div className="loading">気象庁からデータ取得中...</div>;
  if (!weatherData) return <div>データが見つかりません</div>;

  const getWeatherIcon = (code) => {
    if (code.startsWith("1")) return "☀️";
    if (code.startsWith("2")) return "☁️";
    if (code.startsWith("3") || code.startsWith("4")) return "☔";
    return "✨";
  };
  
  const getBgClass = (code) => {
    if (code.startsWith("1")) return "sunny";
    if (code.startsWith("2")) return "cloudy";
    if (code.startsWith("3") || code.startsWith("4")) return "rainy";
    return "sunny";
  };

  return (
    <div className={`app-container ${getBgClass(weatherData.weatherCode)}`}>
      <div className="main-card">
        <select value={cityCode} onChange={(e) => setCityCode(e.target.value)} className="city-select">
          <option value="130000">東京</option>
          <option value="270000">大阪</option>
          <option value="280000">兵庫</option>
        </select>

        <h1>{weatherData.name}</h1>
        <div className="main-icon">{getWeatherIcon(weatherData.weatherCode)}</div>
        <p className="weather-status">{weatherData.status}</p>
        <p className="temp">{weatherData.temp}°C</p>

        <hr />

        <div className="forecast-section">
          <h3>数日間の予報</h3>
          <div className="forecast-list">
            {forecasts.map((f, i) => (
              <div key={i} className="forecast-item">
                <span className="f-time">{f.time}</span>
                <span className="f-icon">{getWeatherIcon(f.code)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
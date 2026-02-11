import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [weather, setWeather] = useState("sunny"); // テスト用に初期値をsunnyに
  const [temp, setTemp] = useState(25);

  // 本来はここで fetch() を使ってAPIからデータを取ります
  // 今回は「背景が変わるか」を確認するために、ボタンで切り替えられるようにします

  return (
    // weatherの状態によってクラス名が変わるように設定
    <div className={`app-container ${weather}`}>
      <div className="main-card">
        <h1>現在の天気</h1>
        <p className="weather-status">{weather.toUpperCase()}</p>
        <p className="temp">{temp}°C</p>

        <div className="test-buttons">
          <p>背景切り替えテスト：</p>
          <button onClick={() => setWeather("sunny")}>晴れ</button>
          <button onClick={() => setWeather("cloudy")}>曇り</button>
          <button onClick={() => setWeather("rainy")}>雨</button>
        </div>
      </div>
    </div>
  )
}

export default App

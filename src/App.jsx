import React, { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [err, setError] = useState("");

  const API_KEY = "bd778668754b3bf07ad2aee8fef314a7";

 useEffect(() => {

    const fetchWeather = async () => {
    try {
      if (!city) return;

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();
      setWeather(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }

    
  };

  fetchWeather()

 },[city])

  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center">
      <div className="p-4 bg-white w-80 flex flex-col gap-4">
        <h1 className="text-xl font-bold">Weather App</h1>

        <input
          placeholder="Enter city"
          className="p-2 border border-black"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />



        {err && <p className="text-red-500">{err}</p>}

        {weather && (
          <div className="text-center mt-4">
            <h1 className="text-xl font-semibold">{weather.name}</h1>
            <p className="text-3xl font-bold">
              {weather.main.temp}°C
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setLoading] = useState(false);

  async function fetchWeather(e) {
    e.preventDefault();

    if (!city) {
      setError("Please enter city name");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=1f6ef7dfc503b9c88c4bc87d3f8d01d4&units=metric`,
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
        return;
      }
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  function handleCity(e) {
    setCity(e.target.value);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-600 text-center mb-6">
          🌤️ Weather App
        </h1>

        <form onSubmit={fetchWeather} className="flex gap-2 mb-6">
          <input
            type="text"
            value={city}
            onChange={handleCity}
            placeholder="Enter city..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Search
          </button>
        </form>

        {isLoading && (
          <p className="text-center text-blue-500 font-medium">Loading ⏳</p>
        )}

        {error && (
          <p className="text-center text-red-500 font-medium bg-red-50 rounded-lg py-2">
            ❌ {error}
          </p>
        )}

        {weather && (
          <div className="bg-blue-50 rounded-xl p-6 text-center mt-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">
              📍 {weather.name}
            </h2>

            <p className="text-5xl font-bold text-blue-600 my-4">
              {weather.main.temp}°C
            </p>

            <p className="text-sm text-gray-500 capitalize mb-4">
              ☁️ {weather.weather[0].main}
            </p>

            <div className="flex justify-around mt-2 text-sm text-gray-600 border-t border-blue-100 pt-4">
              <div>
                <p className="text-xl font-bold text-gray-800">
                  💧 {weather.main.humidity}%
                </p>
                <p className="text-xs text-gray-400 mt-1">Humidity</p>
              </div>
              <div>
                <p className="text-xl font-bold text-gray-800">
                  🌬️ {weather.wind.speed} m/s
                </p>
                <p className="text-xs text-gray-400 mt-1">Wind Speed</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

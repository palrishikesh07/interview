import React, { useState } from 'react'
import { getWeather } from './hook/weatherAPI';

const WeatherComponent = () => {
    const [city, setCity] = useState(null)
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async () => {
        try {
            setLoading(true)
            setError("");
            setWeather(null)

            const result = await getWeather(city);

            setWeather(result);


        } catch (error) {   
            setError(error.message);
        }
        finally {
            setLoading(false);
        }
    }
    return (
        <div>
            <h1>Weather Application</h1>
            <input
                type='text'
                placeholder='Enter City name'
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <button onClick={handleSearch}>
                Search
            </button>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

            {weather && (
                <div>
                    <h2>{weather.city}</h2>

                    <p>
                        Temperature: {weather.temperature}°C
                    </p>

                    <p>
                        Humidity: {weather.humidity}%
                    </p>

                    <p>
                        Condition: {weather.condition}
                    </p>
                </div>
            )}

        </div>
    )
}

export default WeatherComponent
import React, { useEffect, useState } from "react";
import {
  CloudSun,
  Droplets,
  Wind,
  ThermometerSun,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";
import { axiosInstance } from "../config/axiosInstance";

const Weather = () => {
  const [city, setCity] = useState("");
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchCity = async (searchValue) => {
    if (!searchValue.trim()) {
      setError("please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const response = await axiosInstance.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        {
          params: {
            name: searchValue,
            count: 1,
            language: "en",
            format: "json",
          },
        },
      );

      const result = response.data.results?.[0];

      if (!result) {
        setError("city not found. please try another location.");
        return;
      }

      setLocation(result);
      await fetchWeather(result.latitude, result.longitude);
    } catch (error) {
      console.log(error);
      setError("unable to find this location.");
    } finally {
      setLoading(false);
    }
  };

  const fetchWeather = async (latitude, longitude) => {
    try {
      const response = await axiosInstance.get("/forecast", {
        params: {
          latitude,
          longitude,
          current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
          daily: "weather_code,temperature_2m_max,temperature_2m_min",
          hourly: "temperature_2m,weather_code",
          timezone: "auto",
        },
      });

      setWeather(response.data);
    } catch (error) {
      console.log(error);
      setError("unable to fetch weather information.");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchCity(city);
  };

  const getWeatherCondition = (code) => {
    if (code === 0) return "clear sky";
    if ([1, 2, 3].includes(code)) return "partly cloudy";
    if ([45, 48].includes(code)) return "foggy";
    if ([51, 53, 55, 56, 57].includes(code)) return "drizzle";
    if ([61, 63, 65, 66, 67].includes(code)) return "rainy";
    if ([71, 73, 75, 77].includes(code)) return "snowy";
    if ([80, 81, 82].includes(code)) return "rain showers";
    if ([85, 86].includes(code)) return "snow showers";
    if ([95, 96, 99].includes(code)) return "thunderstorm";
    return "weather unavailable";
  };

  useEffect(() => {
    searchCity("Kolkata");
  }, []);

  const weatherDetails = [
    {
      label: "humidity",
      value: weather ? `${weather.current.relative_humidity_2m}%` : "--",
      icon: Droplets,
    },
    {
      label: "wind speed",
      value: weather ? `${weather.current.wind_speed_10m} km/h` : "--",
      icon: Wind,
    },
    {
      label: "feels like",
      value: weather ? `${weather.current.apparent_temperature}°C` : "--",
      icon: ThermometerSun,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 py-6">
      <div>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          <Sparkles size={14} />a little forecast
        </p>

        <h1 className="mt-2 text-3xl font-semibold text-[var(--text)]">
          weather<span className="text-[var(--accent)]">.</span>
        </h1>

        <p className="mt-2 text-sm text-[var(--muted)]">
          a glimpse of what's happening outside.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3"
      >
        <MapPin size={18} className="text-[var(--primary)]" />

        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="search for a city..."
          className="flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-[var(--primary)] p-2.5 text-white transition hover:bg-[var(--secondary)] disabled:opacity-50"
        >
          <Search size={17} />
        </button>
      </form>

      {error && <p className="text-sm text-red-500">{error}</p>}

      {loading && (
        <p className="text-center text-sm text-[var(--muted)]">
          fetching weather information...
        </p>
      )}

      {weather && !loading && (
        <>
          <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl bg-[var(--secondary)] p-7 text-white shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="flex items-center gap-2 text-sm text-white/75">
                    <MapPin size={15} />
                    {location?.name}, {location?.country}
                  </p>

                  <h2 className="mt-6 text-6xl font-light">
                    {weather.current.temperature_2m}°C
                  </h2>

                  <p className="mt-2 text-lg font-medium">
                    {getWeatherCondition(weather.current.weather_code)}
                  </p>

                  <p className="mt-1 text-sm text-white/75">
                    feels like {weather.current.apparent_temperature}°C
                  </p>
                </div>

                <CloudSun
                  size={100}
                  strokeWidth={1.1}
                  className="text-[var(--accent)]"
                />
              </div>

              <div className="mt-10 flex items-center gap-6 border-t border-white/15 pt-5 text-sm text-white/75">
                <span>↑ {weather.daily.temperature_2m_max[0]}°C</span>
                <span>↓ {weather.daily.temperature_2m_min[0]}°C</span>
                <span>humidity {weather.current.relative_humidity_2m}%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {weatherDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5"
                  >
                    <div className="mb-5 inline-flex rounded-xl bg-[var(--soft)] p-2.5 text-[var(--softText)]">
                      <Icon size={19} />
                    </div>

                    <p className="text-xs text-[var(--muted)]">{item.label}</p>

                    <p className="mt-1 text-xl font-semibold text-[var(--text)]">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <h2 className="text-lg font-semibold text-[var(--text)]">
              hourly forecast
            </h2>

            <div className="mt-6 grid grid-cols-3 gap-4 text-center sm:grid-cols-6">
              {weather.hourly.time.slice(0, 6).map((time, index) => (
                <div
                  key={time}
                  className="flex flex-col items-center gap-3 rounded-xl bg-[var(--background)] p-3"
                >
                  <p className="text-xs text-[var(--muted)]">
                    {new Date(time).toLocaleTimeString("en-IN", {
                      hour: "numeric",
                      timeZone: weather.timezone,
                    })}
                  </p>

                  <CloudSun size={24} className="text-[var(--accent)]" />

                  <p className="text-sm font-semibold text-[var(--text)]">
                    {weather.hourly.temperature_2m[index]}°C
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Weather;

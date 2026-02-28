 import axios from "axios"
import { useEffect, useState, useCallback, useRef } from "react"
import '../style/App.css';

const API_KEY = "appid=2a44318a88c074e4bdbd09721e9f08b6"
const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather"

interface WeatherResponse {
 coord: Coordinates;
 weather: WeatherCondition[];
 base: string;
 main: MainMetrics;
 visibility: number;
 wind: Wind;
 clouds: Clouds;
 dt: number;
 sys: SystemInfo;
 timezone: number;
 id: number;
 name: string;
 cod: number;
}

interface Coordinates {
  lon: number;
  lat: number;
}

interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

interface MainMetrics {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
  sea_level?: number;
  grnd_level?: number;
}

interface Wind {
  speed: number;
  deg: number;
  gust?: number;
}

interface Clouds {
  all: number;
}

interface SystemInfo {
  type: number;
  id: number;
  country: string;
  sunrise: number;
  sunset: number;
}

const Loading = () => {
  return (
    <div 
      className="loading-container"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(30, 58, 138, 0.9) 0%, rgba(30, 64, 175, 0.9) 100%), url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="loader"></div>
      <p>Загружается...</p>
    </div>
  );
};

function App() {
  const [data, setData] = useState<WeatherResponse | null>(null)
  const [searchInput, setSearchInput] = useState("Bishkek")
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [backgroundImage, setBackgroundImage] = useState<string>("")
  const suggestionsRef = useRef<HTMLDivElement>(null)

  // Popular cities for suggestions
  const popularCities = [
    'London', 'New York', 'Tokyo', 'Paris', 'Dubai', 'Sydney',
    'Moscow', 'Singapore', 'Hong Kong', 'Bangkok',
    'Berlin', 'Madrid', 'Rome', 'Amsterdam', 'Toronto',
    'Bishkek', 'Istanbul', 'Barcelona', 'Vienna', 'Prague',
    'Москва', 'Санкт-Петербург', 'Киев', 'Алматы', 'Бишкек',
    'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia',
    'Delhi', 'Mumbai', 'Shanghai', 'Beijing', 'Mexico City'
  ]

  // Fetch city photo from Unsplash API
  const fetchCityPhoto = useCallback((city: string) => {
    // Use a simple pixel image as fallback for each city with a color-based approach
    const cityPhotoMap: { [key: string]: string } = {
      'London': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&q=80',
      'New York': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&q=80',
      'Tokyo': 'https://images.unsplash.com/photo-1540959375944-7049f642e9b5?w=1200&q=80',
      'Paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80',
      'Dubai': 'https://images.unsplash.com/photo-1512453909413-d7ede4d451a1?w=1200&q=80',
      'Sydney': 'https://images.unsplash.com/photo-1506973404073-45eb5dba9c1e?w=1200&q=80',
      'Moscow': 'https://images.unsplash.com/photo-1520154326602-bb64f6ea4e37?w=1200&q=80',
      'Singapore': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
      'Hong Kong': 'https://images.unsplash.com/photo-1470959375944-11e92ff32b1b?w=1200&q=80',
      'Bangkok': 'https://images.unsplash.com/photo-1508009603733-85b6ac92338a?w=1200&q=80',
      'Berlin': 'https://images.unsplash.com/photo-1552883066-a114e6a6b6f1?w=1200&q=80',
      'Madrid': 'https://images.unsplash.com/photo-1509099066881-6fdec4fbefad?w=1200&q=80',
      'Rome': 'https://images.unsplash.com/photo-1552832992-5fefe8c9ef14?w=1200&q=80',
      'Amsterdam': 'https://images.unsplash.com/photo-1508489374185-32d15e3ab51e?w=1200&q=80',
      'Toronto': 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1200&q=80',
      'Bishkek': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'Istanbul': 'https://images.unsplash.com/photo-1524181266537-4f20f9d9d6a0?w=1200&q=80',
      'Barcelona': 'https://images.unsplash.com/photo-1562883676-8c6897c1change2?w=1200&q=80',
      'Vienna': 'https://images.unsplash.com/photo-1516550893923-42ac8ee3a31f?w=1200&q=80',
      'Prague': 'https://images.unsplash.com/photo-1508839307336-65a6b74fc6a3?w=1200&q=80',
      'Москва': 'https://images.unsplash.com/photo-1520154326602-bb64f6ea4e37?w=1200&q=80',
      'Санкт-Петербург': 'https://images.unsplash.com/photo-1488747807830-63789f68bb65?w=1200&q=80',
      'Киев': 'https://images.unsplash.com/photo-1548159983-34674b4a9d0e?w=1200&q=80',
      'Алматы': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'Бишкек': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
      'Los Angeles': 'https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=1200&q=80',
      'Chicago': 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80',
      'Houston': 'https://images.unsplash.com/photo-1561594887-641acd9f3f1a?w=1200&q=80',
      'Phoenix': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80',
      'Philadelphia': 'https://images.unsplash.com/photo-1534432629435-11a562d44797?w=1200&q=80',
      'Delhi': 'https://images.unsplash.com/photo-1512621539265-873b68ad2d22?w=1200&q=80',
      'Mumbai': 'https://images.unsplash.com/photo-1529154036615-bc030073f368?w=1200&q=80',
      'Shanghai': 'https://images.unsplash.com/photo-1494521546284-4f5c9f59e053?w=1200&q=80',
      'Beijing': 'https://images.unsplash.com/photo-1508384892330-975395e1f4de?w=1200&q=80',
      'Mexico City': 'https://images.unsplash.com/photo-1508531399487-c8013c2159b1?w=1200&q=80'
    }

    const photoUrl = cityPhotoMap[city] || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80'
    setBackgroundImage(photoUrl)
  }, [])

  const fetchWeather = useCallback((city: string) => {
    if (!city.trim()) {
      setError('Пожалуйста, введите название города')
      setData(null)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)
    
    axios.get(`${WEATHER_API_URL}?q=${encodeURIComponent(city)}&${API_KEY}&lang=ru`)
      .then((res) => {
        setData(res.data)
        setError(null)
        setShowSuggestions(false)
        // Fetch city photo
        fetchCityPhoto(res.data.name)
      })
      .catch((error) => {
        console.error('Ошибка при загрузке данных:', error)
        setData(null)
        setError('Город не найден. Проверьте название и попробуйте снова.')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [fetchCityPhoto])

  // Load initial weather
  useEffect(() => {
    fetchWeather('Bishkek')
  }, [fetchWeather])

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchInput(value)
    
    if (value.trim().length > 0) {
      const filtered = popularCities.filter(city =>
        city.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(filtered.slice(0, 8))
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  // Handle suggestion click
  const handleSuggestionClick = (city: string) => {
    setSearchInput(city)
    setSuggestions([])
    setShowSuggestions(false)
    fetchWeather(city)
  }

  // Handle search submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    fetchWeather(searchInput)
  }

  // Close suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (isLoading && data === null) {
    return <Loading />
  }

  return (
    <div 
      className="weather-container"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(30, 58, 138, 0.85) 0%, rgba(30, 64, 175, 0.85) 100%), url('${backgroundImage}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="weather-app-wrapper">
        {/* Header */}
        <div className="app-header">
          <h1 className="app-title">Weather Worldwide</h1>
          <p className="app-subtitle">Получайте точный прогноз погоды для любого города мира</p>
        </div>

        {/* Search Bar */}
        <form className="search-form" onSubmit={handleSearchSubmit}>
          <div className="search-container" ref={suggestionsRef}>
            <input
              type="text"
              className="search-input"
              placeholder="Введите название города или страны..."
              value={searchInput}
              onChange={handleSearchChange}
              onFocus={() => searchInput.trim().length > 0 && setShowSuggestions(true)}
            />
            <button type="submit" className="search-button">
              ↵
            </button>

            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="suggestions-dropdown">
                {suggestions.map((city, index) => (
                  <div
                    key={index}
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(city)}
                  >
                    {city}
                  </div>
                ))}
              </div>
            )}
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Weather Info */}
        {data && !isLoading && (
          <div className="weather-content">
            <div className="location-header">
              <h2 className="location-name">
                {data?.name}, {data?.sys.country}
              </h2>
            </div>

            <div className="weather-grid">
              {/* Main Temperature Card */}
              <div className="weather-card main-card">
                <div className="temperature-display">
                  <div className="temp-value">
                    {Math.round(data?.main.temp - 273.15)}°C
                  </div>
                  <div className="weather-description">
                    {data?.weather[0]?.description}
                  </div>
                </div>
                <img
                  src={`https://openweathermap.org/img/wn/${data?.weather[0]?.icon}@4x.png`}
                  alt="weather icon"
                  className="weather-icon"
                />
              </div>

              {/* Temperature feels like */}
              <div className="weather-card info-card">
                <div className="card-icon">℃</div>
                <div className="card-label">Ощущается как</div>
                <div className="card-value">
                  {Math.round(data?.main.feels_like - 273.15)}°C
                </div>
              </div>

              {/* Temperature Range */}
              <div className="weather-card info-card">
                <div className="card-icon">↕</div>
                <div className="card-label">Мин / Макс</div>
                <div className="card-value">
                  {Math.round(data?.main.temp_min - 273.15)}° / {Math.round(data?.main.temp_max - 273.15)}°
                </div>
              </div>

              {/* Humidity */}
              <div className="weather-card info-card">
                <div className="card-icon">≈</div>
                <div className="card-label">Влажность</div>
                <div className="card-value">{data?.main.humidity}%</div>
              </div>

              {/* Wind */}
              <div className="weather-card info-card">
                <div className="card-icon">→</div>
                <div className="card-label">Скорость ветра</div>
                <div className="card-value">{data?.wind.speed} м/с</div>
              </div>

              {/* Visibility */}
              <div className="weather-card info-card">
                <div className="card-icon">◐</div>
                <div className="card-label">Видимость</div>
                <div className="card-value">{(data?.visibility / 1000).toFixed(1)} км</div>
              </div>

              {/* Cloudiness */}
              <div className="weather-card info-card">
                <div className="card-icon">≈</div>
                <div className="card-label">Облачность</div>
                <div className="card-value">{data?.clouds.all}%</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
 
export default App
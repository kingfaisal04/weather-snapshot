import { useState, useEffect } from 'react';

// ==========================================
// 1. WEATHER CODES & DESCRIPTION MAPPING
// ==========================================
/**
 * Maps WMO weather interpretation codes to descriptions, ambient glow properties,
 * and high-end cinematic gradients.
 */
const getWeatherDetails = (code, isDay = 1) => {
  const isNight = isDay === 0;
  
  // Clear Sky
  if (code === 0) {
    return {
      label: isNight ? "Clear Night" : "Clear Sky",
      gradient: isNight 
        ? "from-[#020617] via-[#090d16] to-[#17153a]" 
        : "from-[#075985] via-[#0284c7] to-[#b45309]",
      glowColor: isNight ? "bg-indigo-500/20" : "bg-amber-400/25",
      accentText: isNight ? "text-indigo-400" : "text-amber-400",
      accentBorder: isNight ? "border-indigo-500/25" : "border-amber-400/25",
      buttonBg: isNight ? "from-indigo-600 to-violet-600 hover:shadow-indigo-500/20" : "from-amber-500 to-orange-600 hover:shadow-amber-500/20",
      icon: "clear"
    };
  }
  
  // Cloudy (mainly clear, partly cloudy, overcast)
  if ([1, 2, 3].includes(code)) {
    let cloudLabel = "Partly Cloudy";
    if (code === 1) cloudLabel = "Mainly Clear";
    if (code === 3) cloudLabel = "Overcast";
    return {
      label: cloudLabel,
      gradient: isNight 
        ? "from-[#030712] via-[#090d16] to-[#1e293b]" 
        : "from-[#1e293b] via-[#334155] to-[#475569]",
      glowColor: "bg-slate-400/15",
      accentText: "text-slate-300",
      accentBorder: "border-slate-400/20",
      buttonBg: "from-slate-700 to-slate-800 hover:shadow-slate-500/10",
      icon: "cloudy"
    };
  }
  
  // Fog and depositing rime fog
  if ([45, 48].includes(code)) {
    return {
      label: "Foggy",
      gradient: isNight
        ? "from-[#02040a] via-[#080c14] to-[#1e293b]"
        : "from-[#334155] via-[#475569] to-[#94a3b8]",
      glowColor: "bg-zinc-400/15",
      accentText: "text-zinc-400",
      accentBorder: "border-zinc-500/20",
      buttonBg: "from-zinc-700 to-zinc-800 hover:shadow-zinc-500/10",
      icon: "fog"
    };
  }
  
  // Rain / Drizzle / Showers
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return {
      label: [51, 53, 55].includes(code) ? "Drizzle" : "Rainy",
      gradient: isNight
        ? "from-[#020612] via-[#051122] to-[#0c1b30]"
        : "from-[#0f172a] via-[#1e293b] to-[#1d4ed8]",
      glowColor: "bg-blue-500/20",
      accentText: "text-blue-400",
      accentBorder: "border-blue-500/20",
      buttonBg: "from-blue-600 to-cyan-600 hover:shadow-blue-500/20",
      icon: "rain"
    };
  }
  
  // Snow / Snow Showers
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return {
      label: "Snowy",
      gradient: isNight
        ? "from-[#030814] via-[#0b162c] to-[#1e2e4f]"
        : "from-[#1e293b] via-[#475569] to-[#cbd5e1]",
      glowColor: "bg-sky-400/25",
      accentText: "text-sky-300",
      accentBorder: "border-sky-400/20",
      buttonBg: "from-sky-500 to-blue-500 hover:shadow-sky-500/20",
      icon: "snow"
    };
  }
  
  // Thunderstorm
  if ([95, 96, 99].includes(code)) {
    return {
      label: "Thunderstorm",
      gradient: "from-[#04010a] via-[#0f051c] to-[#251042]",
      glowColor: "bg-purple-500/25",
      accentText: "text-purple-400",
      accentBorder: "border-purple-500/25",
      buttonBg: "from-purple-600 to-fuchsia-600 hover:shadow-purple-500/20",
      icon: "thunderstorm"
    };
  }
  
  return {
    label: "Unknown Conditions",
    gradient: "from-[#030712] via-[#0b0f19] to-[#111827]",
    glowColor: "bg-slate-500/10",
    accentText: "text-slate-400",
    accentBorder: "border-slate-500/20",
    buttonBg: "from-slate-700 to-slate-800",
    icon: "cloudy"
  };
};

// ==========================================
// 2. PREMIUM ANIMATED SVG WEATHER ICONS
// ==========================================

const SunIcon = () => (
  <svg className="w-16 h-16 text-amber-300 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" fill="currentColor" className="text-amber-400" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg className="w-16 h-16 text-indigo-200 animate-pulse-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="currentColor" className="text-indigo-300/30" />
    <circle cx="18" cy="5" r="0.5" fill="currentColor" className="animate-pulse" />
    <circle cx="15" cy="8" r="0.5" fill="currentColor" className="animate-pulse delay-75" />
    <circle cx="20" cy="10" r="0.5" fill="currentColor" className="animate-pulse delay-150" />
  </svg>
);

const CloudyIcon = () => (
  <svg className="w-16 h-16 text-slate-200 animate-float-cloud" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.42 0-.83.05-1.22.14A7 7 0 0 0 2 13c0 3.31 2.69 6 6 6Z" fill="currentColor" className="text-white/20" />
  </svg>
);

const FogIcon = () => (
  <svg className="w-16 h-16 text-slate-300 animate-pulse-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 17A3.5 3.5 0 0 0 21 13.5c0-2.79-2.54-4.5-5-4.5-.42 0-.83.05-1.22.14A7 7 0 0 0 2 11c0 3.31 2.69 6 6 6Z" fill="currentColor" className="text-white/10" />
    <path d="M5 21h14" strokeWidth="1.5" />
    <path d="M7 19h10" strokeWidth="1.5" />
  </svg>
);

const RainIcon = () => (
  <svg className="w-16 h-16 text-slate-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 15A3.5 3.5 0 0 0 21 11.5c0-2.79-2.54-4.5-5-4.5-.42 0-.83.05-1.22.14A7 7 0 0 0 2 9c0 3.31 2.69 6 6 6Z" fill="currentColor" className="text-white/20" />
    <path d="M8 17v3" className="animate-rain-drip-1 text-cyan-300" strokeLinecap="round" />
    <path d="M12 18v3" className="animate-rain-drip-2 text-cyan-300" strokeLinecap="round" />
    <path d="M16 17v3" className="animate-rain-drip-3 text-cyan-300" strokeLinecap="round" />
  </svg>
);

const SnowIcon = () => (
  <svg className="w-16 h-16 text-slate-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 15A3.5 3.5 0 0 0 21 11.5c0-2.79-2.54-4.5-5-4.5-.42 0-.83.05-1.22.14A7 7 0 0 0 2 9c0 3.31 2.69 6 6 6Z" fill="currentColor" className="text-white/10" />
    <path d="M8 17.5h.01" strokeWidth="3.5" className="animate-snow-drift-1 text-sky-200" strokeLinecap="round" />
    <path d="M12 18.5h.01" strokeWidth="3.5" className="animate-snow-drift-2 text-sky-100" strokeLinecap="round" />
    <path d="M16 17.5h.01" strokeWidth="3.5" className="animate-snow-drift-3 text-sky-200" strokeLinecap="round" />
  </svg>
);

const ThunderstormIcon = () => (
  <svg className="w-16 h-16 text-slate-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 14A3.5 3.5 0 0 0 21 10.5c0-2.79-2.54-4.5-5-4.5-.42 0-.83.05-1.22.14A7 7 0 0 0 2 8c0 3.31 2.69 6 6 6Z" fill="currentColor" className="text-slate-800/40" />
    <path d="M8 16v2" className="animate-rain-drip-1 text-blue-300" strokeLinecap="round" />
    <path d="M16 16v2" className="animate-rain-drip-3 text-blue-300" strokeLinecap="round" />
    <path d="M13 14l-3 4h3.5l-1.5 4" className="animate-lightning text-yellow-300" fill="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const WeatherIcon = ({ icon, isDay = 1, className = "" }) => {
  const isNight = isDay === 0;
  
  let IconComponent = CloudyIcon;
  if (icon === "clear") {
    IconComponent = isNight ? MoonIcon : SunIcon;
  } else if (icon === "rain") {
    IconComponent = RainIcon;
  } else if (icon === "snow") {
    IconComponent = SnowIcon;
  } else if (icon === "thunderstorm") {
    IconComponent = ThunderstormIcon;
  } else if (icon === "fog") {
    IconComponent = FogIcon;
  }
  
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <IconComponent />
    </div>
  );
};

// ==========================================
// 3. MAIN APPLICATION COMPONENT
// ==========================================

function App() {
  // State variables
  const [cityInput, setCityInput] = useState("");
  const [activeCity, setActiveCity] = useState({
    name: "London",
    country: "United Kingdom",
    countryCode: "GB",
    admin1: "England",
    latitude: 51.5085,
    longitude: -0.1257
  });
  
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshCounter, setRefreshCounter] = useState(0);

  // Effect 1: Fetches Weather Data (AbortController cancellation supported)
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      
      const { latitude, longitude } = activeCity;
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,cloud_cover,pressure_msl,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;

      try {
        const response = await fetch(forecastUrl, { signal });
        
        if (!response.ok) {
          throw new Error("Unable to retrieve weather data from the service.");
        }
        
        const data = await response.json();
        setWeatherData(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error("Fetch weather error:", err);
          setError(err.message || "Failed to fetch weather. Please try again.");
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [activeCity, refreshCounter]);

  // Effect 2: Setup Auto-Refresh Interval
  useEffect(() => {
    if (!autoRefresh) return;

    const intervalId = setInterval(() => {
      setRefreshCounter(prev => prev + 1);
    }, 60000);

    return () => {
      clearInterval(intervalId);
    };
  }, [autoRefresh]);

  // Geocoding search on form submission
  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    const query = cityInput.trim();
    if (!query) return;

    setLoading(true);
    setError(null);

    const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`;

    try {
      const response = await fetch(geocodingUrl);
      if (!response.ok) {
        throw new Error("Network response was not ok during search.");
      }
      
      const data = await response.json();
      
      if (!data.results || data.results.length === 0) {
        setError(`No coordinates found for "${query}". Try checking the spelling.`);
        setLoading(false);
        return;
      }

      const match = data.results[0];
      
      setActiveCity({
        name: match.name,
        country: match.country || "",
        countryCode: match.country_code || "",
        admin1: match.admin1 || "",
        latitude: match.latitude,
        longitude: match.longitude
      });
    } catch (err) {
      console.error("Geocoding search error:", err);
      setError("Geocoding service unavailable. Please check your internet connection.");
      setLoading(false);
    }
  };

  const triggerManualRefresh = () => {
    setRefreshCounter(prev => prev + 1);
  };

  const activeDetails = weatherData 
    ? getWeatherDetails(weatherData.current.weather_code, weatherData.current.is_day) 
    : getWeatherDetails(0, 1);

  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden transition-all duration-1000 bg-gradient-to-br ${activeDetails.gradient}`}>
      
      {/* ==========================================
          DYNAMIC ATMOSPHERIC ORBS (REDESIGN EFFECT)
         ========================================== */}
      <div className={`absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[150px] opacity-25 animate-float-slow pointer-events-none transition-all duration-1000 ${activeDetails.glowColor}`}></div>
      <div className={`absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full blur-[130px] opacity-20 animate-pulse-slow pointer-events-none transition-all duration-1000 ${activeDetails.glowColor}`}></div>

      {/* Main Glassmorphic Container Box */}
      <div className="w-full max-w-4xl bg-slate-950/40 backdrop-blur-3xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.6)] flex flex-col gap-6 md:gap-8 z-10">
        
        {/* ==========================================
            HEADER & SEARCH PANEL (REDESIGN)
           ========================================== */}
        <header className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 shadow-inner">
              <svg className="w-7 h-7 text-white animate-pulse-slow" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 0 0 4 4h9a5 5 0 1 0-.1-9.999 5.002 5.002 0 1 0-9.78 2.096A4.001 4.001 0 0 0 3 15Z" />
              </svg>
            </div>
            <div>
              <h1 id="app-title" className="text-xl md:text-2xl font-extrabold tracking-tight text-white m-0 uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/70">Weather Snapshot</h1>
              <p className="text-[10px] uppercase tracking-widest text-white/50 mt-0.5">Atmospheric Dashboard</p>
            </div>
          </div>

          {/* Capsule City Input Search Form */}
          <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full md:max-w-md gap-2">
            <div className="relative flex-grow">
              <input 
                type="text" 
                placeholder="Search city (e.g. Paris, Tokyo...)" 
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                className="w-full px-5 py-3 pl-11 rounded-2xl bg-slate-950/40 hover:bg-slate-950/50 focus:bg-slate-950/60 border border-white/5 focus:border-indigo-500/40 text-white placeholder-white/40 focus:outline-none backdrop-blur-md shadow-lg transition-all focus:shadow-[0_0_20px_rgba(99,102,241,0.15)] text-sm font-medium"
              />
              <svg className="absolute left-4 top-3.5 w-4 h-4 text-white/45" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.636Z" />
              </svg>
            </div>
            <button 
              type="submit" 
              className={`px-6 py-3 rounded-2xl bg-gradient-to-r ${activeDetails.buttonBg} text-white font-bold hover:scale-[1.02] active:scale-95 shadow-md shadow-black/20 transition-all text-sm shrink-0 cursor-pointer`}
            >
              Search
            </button>
          </form>
        </header>

        {/* Controls Section */}
        <section className="flex flex-wrap items-center gap-3 justify-end text-xs font-semibold">
          <label className="flex items-center gap-2 cursor-pointer text-white/70 select-none bg-slate-950/20 hover:bg-slate-950/30 border border-white/5 px-4 py-2.5 rounded-2xl backdrop-blur-md transition-all">
            <input 
              type="checkbox" 
              checked={autoRefresh} 
              onChange={(e) => setAutoRefresh(e.target.checked)} 
              className="sr-only peer"
            />
            <div className="relative w-7 h-4 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white/70 after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-emerald-500/80"></div>
            <span>Auto-Refresh (1m)</span>
          </label>

          <button 
            type="button"
            onClick={triggerManualRefresh}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-950/20 hover:bg-slate-950/30 border border-white/5 text-white/80 transition-all backdrop-blur-md cursor-pointer"
          >
            <svg className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            Refresh
          </button>
        </section>

        {/* ==========================================
            LOADING / SKELETON STATE
           ========================================== */}
        {loading && (
          <div className="flex flex-col gap-6 animate-pulse">
            <div className="h-56 rounded-3xl bg-slate-950/20 border border-white/5 p-6 md:p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="space-y-3">
                  <div className="h-6 w-48 bg-white/5 rounded-lg"></div>
                  <div className="h-4 w-32 bg-white/5 rounded-lg"></div>
                </div>
                <div className="h-16 w-16 bg-white/5 rounded-2xl"></div>
              </div>
              <div className="flex justify-between items-end">
                <div className="h-12 w-28 bg-white/5 rounded-lg"></div>
                <div className="h-4 w-20 bg-white/5 rounded-lg"></div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(idx => (
                <div key={idx} className="h-28 rounded-2xl bg-slate-950/20 border border-white/5 p-4 space-y-3">
                  <div className="h-4 w-12 bg-white/5 rounded"></div>
                  <div className="h-8 w-20 bg-white/5 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================
            ERROR HANDLING STATE
           ========================================== */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center p-8 bg-red-500/10 border border-red-500/20 rounded-3xl text-center gap-4 backdrop-blur-md">
            <div className="p-3 bg-red-500/15 rounded-full border border-red-500/20">
              <svg className="w-8 h-8 text-red-400 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-red-200">Something went wrong</h3>
              <p className="text-sm text-red-400/80 mt-1 max-w-md">{error}</p>
            </div>
            <button 
              onClick={triggerManualRefresh}
              className="mt-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {/* ==========================================
            SUCCESS STATE: REDESIGNED PANELS
           ========================================== */}
        {!loading && !error && weatherData && (
          <main className="flex flex-col gap-6">
            
            {/* Primary Current Weather Plate */}
            <div className="relative overflow-hidden bg-slate-950/20 border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between shadow-xl gap-6">
              
              {/* Radial Overlay Light Source */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] via-transparent to-white/[0.04] pointer-events-none"></div>
              
              <div className="flex flex-col justify-between h-full gap-2 relative z-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 block mb-1">Current Conditions</span>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">{activeCity.name}</span>
                    <span className="text-sm font-semibold text-white/60">
                      {activeCity.admin1 ? `${activeCity.admin1}, ` : ''}{activeCity.country}
                    </span>
                  </div>
                  <p className="text-[10px] text-white/40 font-semibold mt-1">
                    Lat: {activeCity.latitude.toFixed(3)}° • Lon: {activeCity.longitude.toFixed(3)}°
                  </p>
                </div>
                
                <div className="mt-4 md:mt-8">
                  <div className="flex items-baseline text-white">
                    <span className="text-7xl md:text-8xl font-light tracking-tighter drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)]">
                      {Math.round(weatherData.current.temperature_2m)}
                    </span>
                    <span className="text-3xl md:text-4xl font-semibold -translate-y-6 text-white/80">°</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs font-extrabold bg-white/5 border ${activeDetails.accentBorder} px-3.5 py-1 rounded-full ${activeDetails.accentText}`}>
                      {activeDetails.label}
                    </span>
                    <span className="text-xs text-white/60 font-semibold">
                      Feels like {Math.round(weatherData.current.apparent_temperature)}°C
                    </span>
                  </div>
                </div>
              </div>

              {/* Glowing Icon & Min/Max Badge */}
              <div className="flex flex-col items-center md:items-end justify-center gap-2 relative z-10">
                <div className="relative group p-4">
                  {/* Subtle Glow behind the active weather icon */}
                  <div className={`absolute inset-0 rounded-full blur-2xl opacity-40 transition-all group-hover:scale-110 ${activeDetails.glowColor}`}></div>
                  <WeatherIcon 
                    icon={activeDetails.icon} 
                    isDay={weatherData.current.is_day} 
                    className="scale-[1.4] md:scale-[1.8] drop-shadow-[0_8px_20px_rgba(255,255,255,0.15)] relative z-10 my-4 md:mr-6"
                  />
                </div>
                
                <div className="flex items-center gap-3 text-xs text-white/80 font-bold mt-2 bg-slate-950/30 border border-white/5 px-4 py-2 rounded-2xl backdrop-blur-md">
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                    H: {Math.round(weatherData.daily.temperature_2m_max[0])}°
                  </span>
                  <span className="w-[1px] h-3 bg-white/10"></span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    L: {Math.round(weatherData.daily.temperature_2m_min[0])}°
                  </span>
                </div>
              </div>
            </div>

            {/* Grid of Weather Metrics with micro-glows */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* Metric 1: Humidity */}
              <div className="bg-slate-950/20 border border-white/5 rounded-2xl p-4 flex flex-col justify-between shadow-md hover:border-cyan-500/20 hover:bg-slate-950/30 transition-all group">
                <span className="text-[10px] font-bold text-white/40 tracking-wider uppercase">Humidity</span>
                <div className="flex items-center gap-2.5 mt-2">
                  <svg className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-all shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.53-13.16a1 1 0 00-1.06 0l-3 2.25a1 1 0 00-.37.75v5.5a1 1 0 001 1h6a1 1 0 001-1v-5.5a1 1 0 00-.37-.75l-3-2.25z" clipRule="evenodd" />
                  </svg>
                  <span className="text-2xl font-extrabold text-white">{weatherData.current.relative_humidity_2m}%</span>
                </div>
                <span className="text-[9px] font-bold text-cyan-400/70 mt-1 uppercase tracking-wider">
                  {weatherData.current.relative_humidity_2m < 40 ? "Dry Air" : weatherData.current.relative_humidity_2m <= 60 ? "Comfortable" : "Humid"}
                </span>
              </div>

              {/* Metric 2: Wind Speed */}
              <div className="bg-slate-950/20 border border-white/5 rounded-2xl p-4 flex flex-col justify-between shadow-md hover:border-emerald-500/20 hover:bg-slate-950/30 transition-all group">
                <span className="text-[10px] font-bold text-white/40 tracking-wider uppercase">Wind Speed</span>
                <div className="flex items-center gap-2.5 mt-2">
                  <svg className="w-5 h-5 text-emerald-400 group-hover:rotate-12 transition-all shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5v-.75a7.5 7.5 0 0 0-7.5-7.5H4.5m0-3h.75A10.5 10.5 0 0 1 15 19.5v.75m0-16.5v.75A16.5 16.5 0 0 0 4.5 19.5v.75" />
                  </svg>
                  <span className="text-2xl font-extrabold text-white">{weatherData.current.wind_speed_10m} <span className="text-xs font-bold text-white/40">km/h</span></span>
                </div>
                <span className="text-[9px] font-bold text-emerald-400/70 mt-1 uppercase tracking-wider">
                  {weatherData.current.wind_speed_10m < 11 ? "Light Breeze" : weatherData.current.wind_speed_10m <= 28 ? "Moderate" : "Strong"}
                </span>
              </div>

              {/* Metric 3: Cloud Cover */}
              <div className="bg-slate-950/20 border border-white/5 rounded-2xl p-4 flex flex-col justify-between shadow-md hover:border-blue-400/20 hover:bg-slate-950/30 transition-all group">
                <span className="text-[10px] font-bold text-white/40 tracking-wider uppercase">Cloud Cover</span>
                <div className="flex items-center gap-2.5 mt-2">
                  <svg className="w-5 h-5 text-blue-300 group-hover:translate-x-0.5 transition-all shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z" />
                  </svg>
                  <span className="text-2xl font-extrabold text-white">{weatherData.current.cloud_cover}%</span>
                </div>
                <span className="text-[9px] font-bold text-blue-400/70 mt-1 uppercase tracking-wider">
                  {weatherData.current.cloud_cover < 10 ? "Clear Skies" : weatherData.current.cloud_cover <= 50 ? "Partly Cloudy" : "Overcast"}
                </span>
              </div>

              {/* Metric 4: Air Pressure */}
              <div className="bg-slate-950/20 border border-white/5 rounded-2xl p-4 flex flex-col justify-between shadow-md hover:border-indigo-400/20 hover:bg-slate-950/30 transition-all group">
                <span className="text-[10px] font-bold text-white/40 tracking-wider uppercase">Pressure</span>
                <div className="flex items-center gap-2.5 mt-2">
                  <svg className="w-5 h-5 text-indigo-400 group-hover:scale-105 transition-all shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                  </svg>
                  <span className="text-2xl font-extrabold text-white">{Math.round(weatherData.current.pressure_msl)} <span className="text-xs font-bold text-white/40">hPa</span></span>
                </div>
                <span className="text-[9px] font-bold text-indigo-400/70 mt-1 uppercase tracking-wider">
                  {weatherData.current.pressure_msl > 1013 ? "High Pressure" : "Standard"}
                </span>
              </div>
            </div>

            {/* ==========================================
                5-DAY OUTLOOK: REDESIGNED CAPSULES
               ========================================== */}
            <section className="mt-2">
              <h2 className="text-xs font-bold text-white/50 tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                </svg>
                5-Day Forecast Outlook
              </h2>

              <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar snap-x">
                {weatherData.daily.time.slice(0, 5).map((date, index) => {
                  const dayCode = weatherData.daily.weather_code[index];
                  const dayDetails = getWeatherDetails(dayCode, 1);
                  const isToday = index === 0;

                  const parsedDay = isToday ? "Today" : new Date(date).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });
                  
                  return (
                    <div 
                      key={date}
                      className={`flex-1 min-w-[125px] snap-align-start flex flex-col justify-between py-5 px-3 rounded-2xl transition-all select-none text-center ${isToday ? 'border border-white/20 bg-white/[0.08] shadow-[0_8px_32px_rgba(255,255,255,0.02)]' : 'border border-white/5 bg-slate-950/45 hover:border-white/10'}`}
                    >
                      <span className={`text-xs font-bold uppercase tracking-wider ${isToday ? 'text-white' : 'text-white/40'}`}>{parsedDay}</span>
                      
                      <div className="my-4 flex items-center justify-center">
                        <WeatherIcon 
                          icon={dayDetails.icon} 
                          isDay={1} 
                          className="w-10 h-10 drop-shadow-[0_4px_10px_rgba(255,255,255,0.1)] hover:scale-110 transition-all duration-300"
                        />
                      </div>
                      
                      <span className="text-[10px] font-bold text-white/70 block truncate max-w-full mb-3.5 px-2 py-0.5 bg-white/5 rounded-md border border-white/5 uppercase tracking-wide">
                        {dayDetails.label}
                      </span>
                      
                      <div className="flex items-center justify-center gap-1.5 text-xs font-extrabold w-full">
                        <span className="text-white">{Math.round(weatherData.daily.temperature_2m_max[index])}°</span>
                        <span className="text-white/20">/</span>
                        <span className="text-white/40">{Math.round(weatherData.daily.temperature_2m_min[index])}°</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </main>
        )}
        
        {/* Footer info & network status */}
        <footer className="flex flex-col md:flex-row items-center justify-between text-[10px] text-white/35 border-t border-white/5 pt-5 gap-2 uppercase tracking-widest font-semibold">
          <span>Data via <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline hover:text-white transition-all">Open-Meteo API</a></span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            Last updated: {new Date().toLocaleTimeString()}
          </span>
        </footer>

      </div>
    </div>
  );
}

export default App;

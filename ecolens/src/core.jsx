import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Search, MapPin, Menu, X, LayoutDashboard, LineChart, Zap, Clock, Map, User, Info, MoreVertical, Plus, Trash2, ArrowLeft, RefreshCw, Navigation, Eye, EyeOff, ZoomIn, ZoomOut, Trees, TreePine, Leaf, Sprout } from 'lucide-react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export const Button = React.forwardRef(({ className, variant = 'default', size = 'default', active = false, ...props }, ref) => {
  const baseStyled = "inline-flex items-center justify-center whitespace-nowrap rounded-xl font-bold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 active:scale-95";
  const variants = {
    default: "bg-emerald-600 text-white hover:bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]",
    outline: "border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white backdrop-blur-md",
    ghost: "hover:bg-white/5 text-white/50 hover:text-white",
    indigo: "bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]",
    danger: "bg-red-600/20 text-red-500 border border-red-500/20 hover:bg-red-600 hover:text-white",
  };
  const sizes = {
    default: "h-11 px-6",
    sm: "h-9 px-4 rounded-lg text-xs tracking-widest uppercase",
    lg: "h-14 px-8 text-lg",
    icon: "h-11 w-11 p-0",
  };
  return <button ref={ref} className={cn(baseStyled, variants[variant], sizes[size], className)} {...props} />;
});
Button.displayName = "Button";

export const getAqiColor = (aqi) => {
    if (aqi <= 50) return '#10b981'; 
    if (aqi <= 100) return '#facc15'; 
    if (aqi <= 150) return '#f97316'; 
    return '#ef4444'; 
};

export const getExposureLevel = (totalExposure) => {
  if (totalExposure < 500) return 'SAFE';
  if (totalExposure < 1500) return 'FAIR';
  if (totalExposure < 3000) return 'HIGH';
  return 'DANGER';
};

export const getExposureLevelConfig = (level) => ({
  SAFE: { color: '#10b981', label: 'OPTIMUM', description: 'The air quality is great today.' },
  FAIR: { color: '#facc15', label: 'STABLE', description: 'Some pollution is present.' },
  HIGH: { color: '#f97316', label: 'ALERT', description: 'Air pollution is high here.' },
  DANGER: { color: '#ef4444', label: 'HAZARD', description: 'The air is very bad. Stay inside.' },
}[level]);

export const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('ecolense_activities');
    try { return saved ? JSON.parse(saved, (k, v) => k === 'timestamp' ? new Date(v) : v) : []; } catch (e) { return []; }
  });
  const [savedLocations, setSavedLocations] = useState(() => {
    const saved = localStorage.getItem('ecolense_locations');
    try { return saved ? JSON.parse(saved, (k, v) => k === 'addedAt' ? new Date(v) : v) : []; } catch (e) { return []; }
  });
  const [activeTracking, setActiveTrackingState] = useState(() => {
    const saved = localStorage.getItem('ecolense_active_session');
    try { return saved ? JSON.parse(saved, (k, v) => k === 'startTime' ? new Date(v) : v) : null; } catch (e) { return null; }
  });
  useEffect(() => { localStorage.setItem('ecolense_activities', JSON.stringify(activities)); }, [activities]);
  useEffect(() => { localStorage.setItem('ecolense_locations', JSON.stringify(savedLocations)); }, [savedLocations]);
  useEffect(() => {
    if (activeTracking) localStorage.setItem('ecolense_active_session', JSON.stringify(activeTracking));
    else localStorage.removeItem('ecolense_active_session');
  }, [activeTracking]);
  const addActivity = (activity) => setActivities(prev => [...prev, activity]);
  const deleteActivity = (id) => setActivities(prev => prev.filter(a => a.id !== id));
  const saveLocation = (city) => { if (!savedLocations.some(l => l.id === city.id)) setSavedLocations(prev => [...prev, { ...city, addedAt: new Date() }]); };
  const removeLocation = (id) => setSavedLocations(prev => prev.filter(l => l.id !== id));
  const setActiveTracking = (session) => setActiveTrackingState(session);
  const resetAllData = () => { if (window.confirm("CRITICAL: Purge all local archives?")) { setActivities([]); setSavedLocations([]); setActiveTrackingState(null); localStorage.clear(); } };
  return (
    <AppContext.Provider value={{ activities, addActivity, deleteActivity, savedLocations, saveLocation, removeLocation, activeTracking, setActiveTracking, resetAllData }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

export const fetchGeocoding = async (query) => {
  if (query.length < 2) return [];
  try {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
    const data = await res.json();
    return data.results ? data.results.map(r => ({ id: r.id.toString(), name: r.name, detail: (r.admin1 ? `${r.admin1}, ` : '') + r.country, country: r.country, lat: r.latitude, lng: r.longitude })) : [];
  } catch { return []; }
};

export const fetchAqi = async (lat, lng) => {
  try {
    const res = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lng}&current=us_aqi`);
    const data = await res.json();
    return Math.round(data.current.us_aqi || 50);
  } catch { return 50; }
};

export const CitySearchInput = ({ onSelect, placeholder }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  useEffect(() => {
    if (searchQuery.length < 2) { setSearchResults([]); return; }
    const delay = setTimeout(async () => {
      setIsSearching(true);
      const res = await fetchGeocoding(searchQuery);
      setSearchResults(res);
      setIsSearching(false);
    }, 500);
    return () => clearTimeout(delay);
  }, [searchQuery]);
  return (
    <div className="relative w-full z-[1000]">
      <div className="relative z-[1001]">
        <Search className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-white/30" />
        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={placeholder} className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 focus:border-emerald-500/50 focus:bg-white/10 rounded-xl focus:outline-none text-lg transition-all text-white backdrop-blur-xl" />
      </div>
      {(searchResults.length > 0 || isSearching) && (
        <div className="absolute top-full left-0 right-0 mt-3 p-2 bg-black border border-white/20 rounded-xl shadow-[0_30px_60px_rgba(0,0,0,0.8)] z-[2000] max-h-80 overflow-y-auto backdrop-blur-3xl animate-in zoom-in duration-300">
          {isSearching ? <div className="p-6 text-sm text-white/50 animate-pulse uppercase tracking-[0.4em] font-black font-mono">Syncing...</div> : searchResults.map(city => (
            <button key={city.id} onClick={() => { onSelect(city); setSearchQuery(''); setSearchResults([]); }} className="w-full text-left p-4 hover:bg-emerald-500/20 rounded-lg transition-all flex items-center gap-5 group border border-transparent hover:border-emerald-500/20">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center font-mono font-bold text-emerald-500 text-[10px]">GEO</div>
              <div><div className="font-black text-white text-lg tracking-tight group-hover:text-emerald-400">{city.name}</div><div className="text-[10px] text-white/30 uppercase tracking-widest">{city.detail}</div></div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const MapView = ({ lat, lng, aqi = 0, zoom = 12, className = "" }) => {
  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const [tintActive, setTintActive] = useState(false);
  useEffect(() => {
    if (!window.L || !mapContainer.current) return;
    if (mapInstance.current) { mapInstance.current.setView([lat, lng], zoom); return; }
    mapInstance.current = window.L.map(mapContainer.current, { center: [lat, lng], zoom: zoom, zoomControl: false, attributionControl: false, scrollWheelZoom: true });
    window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', { maxZoom: 19 }).addTo(mapInstance.current);
    const seed = (lat * 1000 + lng * 1000);
    const pseudoRandom = (o) => Math.abs(Math.sin(seed + o));
    const clusterCount = 4 + Math.round(pseudoRandom(1) * 4);
    for (let i = 0; i < clusterCount; i++) {
        const dLat = (pseudoRandom(i * 10) - 0.5) * 0.08;
        const dLng = (pseudoRandom(i * 20) - 0.5) * 0.08;
        const radius = 1000 + (pseudoRandom(i * 30) * 3000);
        const aqiOffset = (pseudoRandom(i * 40) - 0.4) * 100;
        const color = getAqiColor(aqi + aqiOffset);
        window.L.circle([lat + dLat, lng + dLng], { color: color, weight: 1, fillColor: color, fillOpacity: 0.25, radius: radius }).addTo(mapInstance.current);
    }
    const centerColor = getAqiColor(aqi);
    window.L.circle([lat, lng], { color: centerColor, weight: 2, fillColor: centerColor, fillOpacity: 0.4, radius: 2000 }).addTo(mapInstance.current);
    return () => { if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; } };
  }, [lat, lng, aqi, zoom]);
  const getRGBA = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };
  return (
    <div className={cn("w-full h-full relative overflow-hidden", className)}>
        <div className="map-scan-line"></div>
        <div ref={mapContainer} className="w-full h-full"></div>
        {tintActive && (
            <div className="absolute inset-0 pointer-events-none transition-all duration-1000 z-10" style={{ backgroundColor: getRGBA(getAqiColor(aqi), 0.25), mixBlendMode: 'color', boxShadow: `inset 0 0 100px ${getRGBA(getAqiColor(aqi), 0.4)}` }}></div>
        )}
        <div className="absolute top-6 right-6 z-[60] flex flex-col gap-2">
            <button onClick={() => { if (mapInstance.current) mapInstance.current.setZoom(mapInstance.current.getZoom() + 1); }} className="w-10 h-10 rounded-lg bg-black/80 text-white border border-white/10 backdrop-blur-xl hover:bg-emerald-600 transition-all flex items-center justify-center shadow-2xl"><ZoomIn className="w-5 h-5" /></button>
            <button onClick={() => { if (mapInstance.current) mapInstance.current.setZoom(mapInstance.current.getZoom() - 1); }} className="w-10 h-10 rounded-lg bg-black/80 text-white border border-white/10 backdrop-blur-xl hover:bg-emerald-600 transition-all flex items-center justify-center shadow-2xl"><ZoomOut className="w-5 h-5" /></button>
        </div>
        <button onClick={() => setTintActive(!tintActive)} className={`absolute bottom-6 left-6 z-[60] flex items-center gap-3 px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl border-2 transition-all ${tintActive ? 'bg-white text-black border-white' : 'bg-black/90 text-white/40 border-white/10'}`}>
            {tintActive ? <><EyeOff className="w-4 h-4" /> Grade: ACTIVE</> : <><Eye className="w-4 h-4" /> Grade: OFFLINE</>}
        </button>
    </div>
  );
};

export const AppLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const links = [{ name: 'HUB', path: '/dashboard', icon: LayoutDashboard }, { name: 'DATA MAP', path: '/analytics', icon: LineChart }, { name: 'AI ORACLE', path: '/insights', icon: Zap }, { name: 'ARCHIVES', path: '/activity', icon: Clock }, { name: 'SENSOR NODES', path: '/locations', icon: Map }, { name: 'IDENTITY', path: '/profile', icon: User }, { name: 'PROTOCOL', path: '/about', icon: Info }];
  return (
    <div className="relative min-h-screen bg-transparent">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-emerald-900/5 rounded-full blur-[150px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-indigo-900/5 rounded-full blur-[150px]"></div>
        {/* O2 Trees Decorative Elements - Cleaned up */}
        <div className="absolute top-[10%] right-[15%] opacity-5 animate-pulse"><Trees className="w-48 h-48 text-emerald-500 animate-sway" /></div>
        <div className="absolute bottom-[20%] left-[5%] opacity-[0.03]"><TreePine className="w-64 h-64 text-emerald-600 animate-sway" /></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.02] pointer-events-none flex items-center justify-around">
            <Leaf className="w-12 h-12 text-emerald-500 -rotate-45" />
            <Sprout className="w-16 h-16 text-emerald-600 rotate-12" />
            <Leaf className="w-10 h-10 text-emerald-400 rotate-90" />
        </div>
      </div>
      <button onClick={() => setMenuOpen(true)} className="fixed bottom-10 right-10 z-[100] w-14 h-14 bg-white/5 border border-white/10 backdrop-blur-2xl rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-all outline-none focus:outline-none"><Menu className="w-6 h-6" /></button>
      {menuOpen && (<div className="fixed inset-0 bg-black/95 z-[110] flex items-center justify-center p-8 backdrop-blur-3xl"><button onClick={() => setMenuOpen(false)} className="fixed top-12 right-12 text-white/30 hover:text-white transition-all"><X className="w-10 h-10" /></button>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl w-full">{links.map((link) => { const Icon = link.icon; const isActive = location.pathname === link.path; return (
                <button key={link.path} onClick={() => { navigate(link.path); setMenuOpen(false); }} className={`group p-6 rounded-xl border transition-all text-left overflow-hidden ${isActive ? 'bg-emerald-600 border-emerald-400 font-bold' : 'bg-white/5 border-white/5 hover:border-white/20'}`}><Icon className={`w-8 h-8 mb-4 transition-all ${isActive ? 'text-white' : 'text-emerald-500'}`} /><span className={`text-2xl font-black tracking-tight block ${isActive ? 'text-white' : 'text-white/80'}`}>{link.name}</span></button>
              );})}</div></div>)}
      <div className="relative z-10"><Outlet /></div>
    </div>
  );
};

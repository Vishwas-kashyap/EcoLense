import { useState, useEffect } from 'react';
import { useAppContext, fetchAqi, CitySearchInput, getAqiColor, getExposureLevel, getExposureLevelConfig, MapView, Button } from './core';
import { Navigation, Shield, Trash2, ArrowRight, Zap, MapPin, Activity, Info, RefreshCw, Layers, Cpu, Radio, Target, Search, Clock, Wifi, Heart, Activity as ActivityIcon, Trees, Sprout } from 'lucide-react';

const DashboardPage = () => {
  const { activities, addActivity, activeTracking, setActiveTracking, resetAllData } = useAppContext();
  const [selectedCity, setSelectedCity] = useState(null);
  const [aqi, setAqi] = useState(0);
  const [loading, setLoading] = useState(false);
  const [autoScanEnabled, setAutoScanEnabled] = useState(false);

  useEffect(() => {
    if (activeTracking && !selectedCity) {
      setSelectedCity({ id: activeTracking.cityId, name: activeTracking.cityName, lat: activeTracking.lat || 0, lng: activeTracking.lng || 0, fromSession: true });
      setAqi(activeTracking.startAqi);
    }
  }, [activeTracking, selectedCity]);

  const handleCitySelect = async (city) => {
    setSelectedCity(city);
    setLoading(true);
    const val = await fetchAqi(city.lat, city.lng);
    setAqi(val);
    setLoading(false);
  };

  const startTracking = () => {
    if (!selectedCity) return;
    setActiveTracking({ startTime: new Date(), cityId: selectedCity.id, cityName: selectedCity.name, startAqi: aqi, lat: selectedCity.lat, lng: selectedCity.lng });
  };

  const stopTracking = () => {
    if (!activeTracking) return;
    const durationHours = (new Date().getTime() - new Date(activeTracking.startTime).getTime()) / (1000 * 60 * 60);
    const exposure = durationHours * activeTracking.startAqi;
    addActivity({ id: Date.now().toString(), locationId: activeTracking.cityId, locationName: activeTracking.cityName, aqi: activeTracking.startAqi, hours: durationHours, exposure, timestamp: new Date() });
    setActiveTracking(null);
  };

  const handleAutoScan = () => {
    if (!navigator.geolocation) { alert("GPS OFFLINE."); return; }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;
        const currentAqi = await fetchAqi(latitude, longitude);
        setSelectedCity({ id: 'current', name: 'LOCAL NODE-01', lat: latitude, lng: longitude });
        setAqi(currentAqi);
        setLoading(false);
        setAutoScanEnabled(true);
    }, () => { alert("PERMISSION DENIED."); setLoading(false); });
  };

  const config = getExposureLevelConfig(getExposureLevel(aqi * 10));
  const totalExposureValue = activities.reduce((s, a) => s + (a.exposure || 0), 0).toFixed(0);
  const avgAqiValue = activities.length > 0 ? (activities.reduce((s, a) => s + a.aqi, 0) / activities.length).toFixed(0) : 0;

  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col pt-24 pb-40 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-20"><div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div><div className="absolute top-0 left-1/4 w-[1px] h-full bg-emerald-500/10"></div><div className="absolute top-0 right-1/4 w-[1px] h-full bg-emerald-500/10"></div></div>

      <div className="max-w-[1750px] mx-auto w-full flex-1 flex flex-col gap-10 relative z-10">
        <header className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-white/5 pb-10">
          <div><div className="flex items-center gap-3 mb-3"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div><span className="text-[10px] font-black tracking-[0.6em] text-emerald-500 uppercase font-mono">SYSTEM: ONLINE_CORE</span></div><h1 className="text-7xl font-black tracking-tighter uppercase italic leading-none reveal-text font-outline-subtle">ACCESS HUB</h1></div>
          <div className="flex items-center gap-6"><div className="hidden lg:flex flex-col items-end px-6 border-r border-white/10 uppercase italic"><div className="text-[10px] font-black text-white/20 tracking-widest mb-1 italic">Atmospheric Sink</div><div className="text-xl font-black text-emerald-500 uppercase">Synchronized</div></div>
             <div className="flex gap-4"><Button variant="ghost" onClick={resetAllData} className="px-6 h-14 rounded-2xl text-[9px] font-black tracking-[0.3em] uppercase text-red-500/50 hover:text-red-500 hover:bg-red-500/10 hover-shine">PURGE ARCHIVES</Button><Button onClick={handleAutoScan} className="h-16 px-10 rounded-2xl font-black italic tracking-tighter bg-indigo-600 hover:bg-indigo-500 shadow-2xl transition-all"><Navigation className={`w-4 h-4 mr-3 ${loading ? 'animate-spin' : ''}`} /> GEO-SYNC</Button></div></div>
        </header>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-3 flex flex-col gap-10 animate-in slide-in-from-left-4 duration-700">
              <div className="p-10 rounded-[2.5rem] bg-white/5 border border-white/5 backdrop-blur-3xl flex-1 flex flex-col justify-between hover-glow group transition-all duration-700 relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Radio className="w-32 h-32" /></div>
                 <div className="absolute -bottom-10 -left-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity rotate-12"><Sprout className="w-40 h-40 text-emerald-500 animate-sway" /></div>
                 <div className="relative z-10">
                    <div className="flex items-center justify-between mb-12"><div className="flex items-center gap-2"><Cpu className="w-8 h-8 text-emerald-500/20 group-hover:text-emerald-500 transition-colors" /><Sprout className="w-4 h-4 text-emerald-500/40" /></div><div className="text-[9px] font-black tracking-[0.3em] text-white/30 uppercase italic font-mono">NODE SENSOR v1.2</div></div>
                    <div className="flex items-end gap-3 mb-6"><span className="text-9xl font-black tracking-tighter leading-none font-mono">{loading ? '--' : aqi}</span><span className="text-xl font-bold text-white/10 uppercase tracking-[0.3em] mb-4">AQI</span></div>
                    <div className="h-[2px] w-full bg-white/5 overflow-hidden rounded-full mb-8"><div className="h-full transition-all duration-[2000ms] shadow-[0_0_20px_emerald]" style={{ width: `${Math.min(aqi, 100)}%`, backgroundColor: getAqiColor(aqi) }}></div></div>
                    <h3 className="text-4xl font-black uppercase italic tracking-tighter mb-4" style={{ color: config.color }}>{config.label}</h3><p className="text-lg text-white/40 font-medium italic leading-relaxed border-l-2 border-white/10 pl-6 group-hover:border-emerald-500/30 transition-all font-bold">{config.description}</p>
                 </div>
                 {activeTracking && (<div className="mt-10 p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-between animate-pulse"><div><div className="text-[9px] font-semibold text-indigo-500 uppercase tracking-widest leading-loose">CYCLES ACTIVE</div><div className="text-sm font-black text-white italic">{activeTracking.cityName}</div></div><Radio className="w-5 h-5 text-indigo-500" /></div>)}
              </div>
              <div className="p-8 rounded-[2rem] bg-white/5 border border-white/5 backdrop-blur-3xl group hover:bg-white/[0.08] transition-all duration-700 shadow-xl overflow-hidden relative">
                <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-20 transition-all group-hover:scale-110 duration-1000"><Trees className="w-24 h-24 text-emerald-500 animate-sway" /></div>
                <div className="flex items-center gap-6 relative z-10"><div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 group-hover:bg-emerald-600 transition-all duration-700 shadow-xl"><Trees className="w-7 h-7 text-emerald-500 group-hover:text-white" /></div><div><div className="text-sm font-black text-white uppercase tracking-tight">O2 CORE SYNC</div><div className="text-[10px] font-bold text-emerald-500 tracking-[0.4em] uppercase mt-1">VIBRANT</div></div></div>
              </div>
          </div>

          <div className="lg:col-span-6 h-[700px] lg:h-auto flex flex-col gap-10 animate-in zoom-in duration-1000">
             <div className="flex-1 rounded-[3.5rem] border border-white/10 bg-black/40 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.6)] relative group">
                 <div className="absolute top-10 left-10 z-[60] py-2.5 px-6 rounded-full bg-black/80 border border-white/10 backdrop-blur-xl flex items-center gap-4"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>{selectedCity ? (<span className="text-4xl font-black uppercase tracking-tighter text-white italic animate-in zoom-in duration-500">{selectedCity.name}</span>) : (<span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/60">AWAITING NODE SETUP...</span>)}</div>
                {selectedCity ? (<MapView lat={selectedCity.lat} lng={selectedCity.lng} aqi={aqi} className="group-hover:scale-105 transition-all duration-[5000ms]" />) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#080808] p-12"><div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at center, #10b981 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
                       <div className="w-48 h-48 rounded-full border border-white/5 flex items-center justify-center mb-16 animate-pulse relative"><div className="absolute inset-0 border border-emerald-500/20 rounded-full scale-125 animate-ping"></div><Target className="w-20 h-20 text-white/10" /></div>
                       <div className="max-w-md w-full relative z-[2001]"><CitySearchInput onSelect={handleCitySelect} placeholder="COORDINATE IDENTIFIER..." /></div><p className="mt-12 text-[10px] font-black tracking-[0.6em] text-white/30 uppercase italic">SEARCH TO INITIALIZE CORE MAP</p></div>)}
                {selectedCity && (<div className="absolute bottom-12 left-12 right-12 z-[60] flex items-center justify-center"><div className="p-5 rounded-[2.5rem] bg-black/80 backdrop-blur-3xl border border-white/10 shadow-3xl flex items-center gap-8 animate-in slide-in-from-bottom-10 duration-1000">
                        {activeTracking ? (<Button variant="danger" className="h-16 px-12 rounded-2xl text-lg font-black uppercase tracking-widest shadow-2xl transition-all" onClick={stopTracking}>DISCONNECT NODE_SYNC</Button>) : (<Button className="h-16 px-12 rounded-2xl text-xl font-black italic tracking-tighter bg-emerald-600 hover:scale-105 shadow-2xl transition-all" onClick={startTracking} disabled={loading}>INITIALIZE ACTIVE TRACKING</Button>)}
                        <div className="h-10 w-[1px] bg-white/15"></div><div className="flex gap-3"><div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/30 hover:text-emerald-500 hover:bg-emerald-500/10 transition-all"><Search className="w-5 h-5" /></div><div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/30 hover:text-emerald-500 hover:bg-emerald-500/10 transition-all"><ActivityIcon className="w-5 h-5" /></div></div></div></div>)}
             </div>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-10 animate-in slide-in-from-right-4 duration-700">
             {/* RESTORED PERSONAL AQI SLOT */}
             <div className="p-10 rounded-[3rem] bg-emerald-600/10 border border-emerald-500/30 backdrop-blur-3xl group shadow-[0_0_50px_rgba(16,185,129,0.15)] relative overflow-hidden flex flex-col justify-between">
                <div className="absolute -bottom-8 -right-8 p-0 opacity-[0.08] group-hover:scale-125 transition-transform duration-1000"><Heart className="w-48 h-48 text-emerald-500" /></div>
                <div className="relative z-10">
                   <div className="flex items-center gap-3 mb-10"><ActivityIcon className="w-5 h-5 text-emerald-500" /><span className="text-[10px] font-black text-emerald-500/50 tracking-[0.5em] uppercase italic font-mono uppercase">PERSONAL AQI SLOT</span></div>
                   <div className="flex items-baseline gap-4 mb-2"><span className="text-7xl font-black tracking-tighter text-white font-mono leading-none">{avgAqiValue}</span><span className="text-lg font-bold text-white/20 uppercase tracking-widest">AVG</span></div>
                   <div className="text-[10px] font-black text-white/20 tracking-widest uppercase italic mb-8">System Biometric Average</div>
                   <div className="p-6 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between group-hover:bg-black/60 transition-all">
                      <div><div className="text-[9px] font-black text-white/30 tracking-widest uppercase italic">Cumulative Exposure</div><div className="text-2xl font-black text-white font-mono mt-1">{totalExposureValue} <span className="text-[10px] text-white/20 uppercase">PTS</span></div></div>
                      <Zap className="w-8 h-8 text-emerald-500 animate-pulse" />
                   </div>
                </div>
                <div className="mt-10 text-[9px] font-bold text-white/20 leading-loose border-t border-white/5 pt-8 italic font-mono uppercase tracking-[0.2em]">Bio-Sync active. Tracking complete atmospheric history.</div>
             </div>
             
             <div className="p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/5 backdrop-blur-xl group hover:bg-white/5 transition-all duration-700">
                <div className="flex items-center justify-between"><div className="flex items-center gap-5"><div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 shadow-xl group-hover:rotate-[10deg] transition-all"><RefreshCw className="w-7 h-7 text-white/20 group-hover:text-emerald-500" /></div><div><div className="text-sm font-black text-white uppercase tracking-tight">GLOBAL RELAY</div><div className="text-[10px] font-bold text-white/20 group-hover:text-emerald-500 transition-all tracking-[0.4em] uppercase mt-1">OPTIMIZED</div></div></div><div className="w-8 h-4 bg-white/5 rounded-full relative"><div className="absolute left-1 top-1 w-2 h-2 rounded-full bg-white/20"></div></div></div>
             </div>
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-[100] border-t border-white/10 bg-black/95 backdrop-blur-3xl shadow-[0_-20px_50px_rgba(0,0,0,0.8)]"><div className="ticker-wrap"><div className="ticker"><div className="ticker__item">London: 62 AQI // STABLE</div><div className="ticker__item">Tokyo: 28 AQI // OPTIMUM</div><div className="ticker__item">New York: 45 AQI // OPTIMUM</div><div className="ticker__item">Paris: 51 AQI // STABLE</div><div className="ticker__item">Singapore: 35 AQI // OPTIMUM</div><div className="ticker__item">Mumbai: 112 AQI // ALERT</div><div className="ticker__item">Delhi: 184 AQI // HAZARD</div></div></div></div>
    </div>
  );
};

export default DashboardPage;

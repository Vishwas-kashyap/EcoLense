import { useState, useEffect } from 'react';
import { Button, useAppContext, fetchAqi, CitySearchInput, getExposureLevel, getExposureLevelConfig, MapView, getAqiColor } from './core';
import { ArrowLeft, ArrowRight, Leaf, Activity as ActivityIcon, Globe, Shield, MapPin, Calendar, Zap, AlertTriangle, CheckCircle, TrendingDown, Map, Bookmark, X, Plus, Trash2, Settings, Bell, Download, LogOut, Timer, Cpu, BarChart2, Brain, Wind, Heart, Info, RefreshCw, ZapOff, Droplets, Thermometer, Radio, Trees, TreePine, Sprout } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-transparent overflow-hidden relative selection:bg-emerald-500 selection:text-black flex flex-col">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] bg-emerald-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[5%] right-[-5%] w-[45%] h-[45%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        {/* O2 Trees Decorative Background */}
        <div className="absolute top-[15%] right-[10%] opacity-10 blur-sm scale-150"><Trees className="w-64 h-64 text-emerald-500 animate-sway" /></div>
        <div className="absolute bottom-[10%] left-[5%] opacity-5 blur-[2px] -rotate-12"><TreePine className="w-96 h-96 text-emerald-700 animate-sway" /></div>
        <div className="absolute top-1/4 left-1/3 opacity-[0.03] animate-pulse"><Sprout className="w-20 h-20 text-emerald-400 animate-sway" /></div>
      </div>
      <header className="absolute top-0 left-0 right-0 z-[100] px-8 py-10 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-default"><div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 group-hover:rotate-[15deg] transition-all duration-500"><Leaf className="w-5 h-5 text-emerald-500" /></div><span className="text-2xl font-black tracking-tighter text-white uppercase group-hover:text-emerald-500 transition-colors">ECOLENS</span></div>
          <Button variant="ghost" onClick={() => navigate('/dashboard')} className="text-xs font-black tracking-[0.2em] uppercase text-white/50 hover:text-white hover:tracking-[0.4em] transition-all bg-white/5 border border-white/10 px-6 h-12 rounded-full">ACCESS HUB</Button>
        </div>
      </header>
      <main className="flex-1 pt-48 pb-20 px-8 relative z-10 flex flex-col items-center justify-center text-center">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black tracking-[0.4em] text-emerald-500 uppercase mb-12 animate-in fade-in slide-in-from-bottom-2 duration-1000 group cursor-default hover:border-emerald-500/30"><Cpu className="w-3 h-3 group-hover:rotate-180 transition-all duration-700" /> SYSTEM ONLINE // v1.2</div>
          <h1 className="text-[clamp(60px,12vw,184px)] leading-[0.9] font-black tracking-tighter text-white mb-12 uppercase animate-in fade-in zoom-in duration-1000 reveal-text">BREATHE<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-indigo-500">DIGITAL</span> AIR</h1>
          <p className="text-2xl md:text-3xl text-white/40 max-w-3xl leading-relaxed mb-16 font-medium animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 reveal-text">Check exactly what you're breathing. No matter where you are, we'll tell you how safe the air is.</p>
          <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
            <Button size="lg" onClick={() => navigate('/dashboard')} className="rounded-2xl h-20 px-12 text-xl font-black tracking-tight hover-shine group overflow-hidden bg-emerald-600"><span className="relative z-10 flex items-center">INITIALIZE CORE<ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-all duration-500" /></span></Button>
            <Button variant="outline" size="lg" className="h-20 px-12 rounded-2xl font-black tracking-tight text-xl hover:bg-white hover:text-black transition-all font-bold uppercase">CONNECT NODES</Button>
          </div>
        </div>
      </main>
      <div className="ticker-wrap relative z-20"><div className="ticker"><div className="ticker__item">New Delhi: 154 AQI // HAZARD</div><div className="ticker__item">New York: 42 AQI // OPTIMUM</div><div className="ticker__item">London: 58 AQI // STABLE</div><div className="ticker__item">Tokyo: 31 AQI // OPTIMUM</div><div className="ticker__item">Beijing: 189 AQI // HAZARD</div><div className="ticker__item">Mumbai: 112 AQI // ALERT</div></div></div>
    </div>
  );
};

export const ActivityPage = () => {
    const navigate = useNavigate();
    const { activities, deleteActivity } = useAppContext();
    const sortedActivities = [...activities].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return (
      <div className="min-h-screen">
        <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6 backdrop-blur-xl border-b border-white/5 bg-white/5">
          <div className="max-w-7xl mx-auto flex items-center justify-between"><Button variant="ghost" onClick={() => navigate('/dashboard')} className="h-9 w-9 rounded-full p-0 flex items-center justify-center border border-white/5 bg-white/5 hover:scale-110 transition-all"><ArrowLeft className="w-4 h-4 text-white/50" /></Button><span className="text-xl font-black tracking-tighter text-white uppercase italic">ARCHIVE DEPOT</span></div>
        </header>
        <main className="pt-32 pb-40 px-8 animate-in fade-in duration-1000">
          <div className="max-w-5xl mx-auto">
            <div className="mb-20 text-center"><h1 className="text-6xl font-black tracking-tighter text-white mb-4 uppercase italic">ARCHIVES</h1><p className="text-lg text-white/30 font-bold italic uppercase">A log of all the places you've checked.</p></div>
            <div className="space-y-4">
              {sortedActivities.length === 0 ? (<div className="py-40 text-center rounded-2xl bg-white/5 border border-white/10 border-dashed"><ActivityIcon className="w-12 h-12 text-white/10 mx-auto mb-6" /><p className="text-lg text-white/20 font-black uppercase tracking-widest leading-loose">No cycle history yet.</p></div>) : sortedActivities.map((log) => (
                <div key={log.id} className="p-8 rounded-2xl bg-white/5 border border-white/5 hover-glow hover-shine backdrop-blur-3xl flex flex-col md:flex-row items-center justify-between group overflow-hidden relative">
                  <div className="flex items-center gap-8 w-full md:w-auto"><div className="w-16 h-16 rounded-xl flex flex-col items-center justify-center font-black text-white shrink-0 shadow-xl" style={{ backgroundColor: getAqiColor(log.aqi) }}><span className="text-2xl leading-none">{log.aqi}</span><span className="text-[8px] uppercase font-bold tracking-widest mt-1">AQI</span></div>
                    <div><h3 className="text-2xl font-black text-white mb-1 group-hover:text-emerald-500 transition-colors uppercase italic">{log.locationName}</h3><div className="flex flex-wrap items-center gap-5 text-[9px] font-black text-white/20 uppercase tracking-widest font-mono"><span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-emerald-500" /> {new Date(log.timestamp).toLocaleDateString()}</span><span className="flex items-center gap-1.5"><Timer className="w-3.5 h-3.5 text-indigo-500" /> {log.hours.toFixed(2)} HOURS</span></div></div></div>
                  <div className="flex items-center gap-10 w-full md:w-auto justify-between md:justify-end mt-8 md:mt-0 pt-8 md:pt-0 border-t md:border-t-0 border-white/5"><div className="text-right"><div className="text-3xl font-black text-white group-hover:text-emerald-500 transition-colors uppercase font-mono">{log.exposure.toFixed(0)}</div><div className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em]">HEALTH IMPACT</div></div><button onClick={() => deleteActivity(log.id)} className="w-12 h-12 rounded-xl bg-red-600/20 flex items-center justify-center text-red-500 border border-red-500/30 hover:bg-red-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-[0_0_20px_rgba(239,68,68,0.2)]"><Trash2 className="w-5 h-5" /></button></div></div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  };

export const LocationsPage = () => {
    const navigate = useNavigate();
    const { savedLocations, saveLocation, removeLocation, activities } = useAppContext();
    const [showAdd, setShowAdd] = useState(false);
    const [liveAqiCache, setLiveAqiCache] = useState({});
    useEffect(() => {
      const updateAqis = async () => {
        const newCache = {};
        await Promise.all(savedLocations.map(async (loc) => { newCache[loc.id] = await fetchAqi(loc.lat, loc.lng); }));
        setLiveAqiCache(newCache);
      };
      if (savedLocations.length > 0) updateAqis();
    }, [savedLocations]);
    return (
      <div className="min-h-screen">
         <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6 backdrop-blur-xl border-b border-white/5 bg-white/5">
          <div className="max-w-7xl mx-auto flex items-center justify-between"><Button variant="ghost" onClick={() => navigate('/dashboard')} className="h-9 w-9 rounded-full p-0 flex items-center justify-center border border-white/5 bg-white/5"><ArrowLeft className="w-4 h-4 text-white/50" /></Button><span className="text-xl font-black tracking-tighter text-white uppercase italic">SENSOR NODES</span></div>
        </header>
        <main className="pt-32 pb-40 px-8 animate-in fade-in duration-1000">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-10 text-center md:text-left">
              <div className="max-w-xl"><h1 className="text-6xl font-black tracking-tighter text-white mb-4 uppercase italic">NEURAL MAP</h1><p className="text-xl text-white/30 font-bold italic uppercase">Locations you follow closely.</p></div>
              {!showAdd && (<Button onClick={() => setShowAdd(true)} className="h-16 px-10 rounded-2xl bg-emerald-600 text-white font-black text-lg shadow-2l transition-all"><Plus className="w-5 h-5 mr-3" /> REGISTER NEW NODE</Button>)}
            </div>
            {showAdd && (<div className="p-12 rounded-3xl bg-white/5 border border-white/10 mb-20 relative backdrop-blur-3xl animate-in zoom-in duration-700 shadow-2xl"><button onClick={() => setShowAdd(false)} className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/20 hover:text-white transition-all"><X className="w-5 h-5" /></button><CitySearchInput placeholder="COORDINATE IDENTIFIER..." onSelect={(city) => { saveLocation(city); setShowAdd(false); }} /></div>)}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {savedLocations.map(loc => {
                const aqi = liveAqiCache[loc.id] || 0;
                return (
                  <div key={loc.id} className="rounded-[2.5rem] bg-white/5 border border-white/5 hover-shine backdrop-blur-3xl overflow-hidden flex flex-col transition-all duration-700 group h-[500px] relative">
                    <button onClick={() => removeLocation(loc.id)} className="absolute top-6 right-6 w-14 h-14 rounded-2xl bg-red-600/10 backdrop-blur-xl flex items-center justify-center text-red-500 border border-red-500/20 hover:bg-red-600 hover:text-white transition-all z-[100] shadow-[0_0_30px_rgba(239,68,68,0.3)] hover:scale-110"><Trash2 className="w-6 h-6" /></button>
                    <div className="h-[240px] relative"><MapView lat={loc.lat} lng={loc.lng} aqi={aqi} zoom={11} /></div>
                    <div className="p-10 flex flex-col justify-between flex-1">
                       <div><h3 className="text-3xl font-black text-white tracking-tighter mb-2 uppercase italic">{loc.name}</h3><div className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{loc.country}</div></div>
                       <div className="flex items-end justify-between border-t border-white/5 pt-8 mt-auto">
                          <div><div className={`text-5xl font-black`} style={{ color: getAqiColor(aqi) }}>{aqi || '---'}</div><div className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-2 font-mono">LIVE AQI</div></div>
                          <div className="text-right"><div className="text-3xl font-black text-white font-mono">{activities.filter(a => a.locationId === loc.id).length}</div><div className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-2 uppercase">VISITS</div></div>
                       </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    );
  };
  
export const AnalyticsPage = () => {
    const navigate = useNavigate();
    const { activities } = useAppContext();
    const chartData = Array.from({ length: 7 }).map((_, i) => { 
        const date = new Date(); date.setDate(date.getDate() - (6 - i)); 
        const dayActivities = activities.filter(a => new Date(a.timestamp).toDateString() === date.toDateString());
        return { day: date.toLocaleDateString('en-US', { weekday: 'short' }), exposure: Math.round(dayActivities.reduce((sum, a) => sum + (a.exposure || 0), 0)) };
    });
    return (
      <div className="min-h-screen">
        <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6 backdrop-blur-xl border-b border-white/5 bg-black/20"><div className="max-w-7xl mx-auto flex items-center justify-between"><Button variant="ghost" onClick={() => navigate('/dashboard')} className="h-9 w-9 rounded-full p-0 flex items-center justify-center border border-white/5 bg-white/5"><ArrowLeft className="w-4 h-4 text-white/50" /></Button><span className="text-xl font-black tracking-tighter text-white uppercase italic">DATA MAP</span></div></header>
        <main className="pt-32 pb-40 px-8 animate-in fade-in duration-1000">
           <div className="max-w-6xl mx-auto"><div className="mb-20 text-center"><h1 className="text-6xl font-black tracking-tighter text-white mb-6 uppercase italic">STATISTICS</h1><p className="text-xl text-white/30 font-bold italic uppercase">Total health risk this week: <span className="text-emerald-500">{chartData.reduce((s,d)=>s+d.exposure,0)} units</span></p></div>
              <div className="p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-3xl shadow-2xl h-[500px]">
                  <ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="clr" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 900 }} dy={20} /><YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 900 }} /><Tooltip contentStyle={{ backgroundColor: 'black', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '15px' }} /><Area type="monotone" dataKey="exposure" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#clr)" /></AreaChart></ResponsiveContainer>
              </div></div></main></div>
    );
  };
  
export const InsightsPage = () => {
    const navigate = useNavigate();
    const { activities } = useAppContext();
    const [analyzing, setAnalyzing] = useState(true);
    useEffect(() => { setTimeout(() => setAnalyzing(false), 2000); }, []);
    const avgAqi = activities.length > 0 ? activities.reduce((s, a) => s + a.aqi, 0) / activities.length : 0;
    const getAdvice = () => {
        if (activities.length === 0) return [{ icon: Globe, title: "DATA GAP", text: "Start tracking some places to get personalized health advice." }];
        if (avgAqi > 150) return [
            { icon: Shield, title: "DANGER LEVEL", text: "The air is very bad. Wear a high-quality mask if you must go outside." },
            { icon: Wind, title: "STAY INSIDE", text: "Close all windows and use an air purifier if you have one." },
            { icon: Heart, title: "REST UP", text: "Avoid heavy exercise until the air clears up." }
        ];
        if (avgAqi > 70) return [
            { icon: AlertTriangle, title: "BE CAREFUL", text: "Pollution is rising. Try to spend less time outdoors today." },
            { icon: Droplets, title: "DRINK WATER", text: "Stay hydrated to help your body deal with the dust and smoke." }
        ];
        return [
            { icon: CheckCircle, title: "AIR IS GOOD", text: "The air is clean! Perfect time for outdoor activities and exercise." },
            { icon: Info, title: "ALL CLEAR", text: "Everything looks safe. Keep checking the map for any changes." }
        ];
    };
    return (<div className="min-h-screen">
        <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6 backdrop-blur-xl border-b border-white/5 bg-white/5">
          <div className="max-w-7xl mx-auto flex items-center justify-between"><Button variant="ghost" onClick={() => navigate('/dashboard')} className="h-9 w-9 rounded-full p-0 flex items-center justify-center border border-white/5 bg-white/5"><ArrowLeft className="w-4 h-4 text-white/50" /></Button><span className="text-xl font-black tracking-tighter text-white uppercase italic">AI ORACLE</span></div>
        </header>
        <main className="pt-32 pb-40 px-8 animate-in fade-in duration-1000">
          <div className="max-w-4xl mx-auto">
             <div className="text-center mb-24"><div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black tracking-[0.4em] text-emerald-500 uppercase mb-8 shadow-xl"><Brain className="w-4 h-4" /> NEURAL LOGIC ENGINE</div>
                <h1 className="text-7xl font-black tracking-tighter text-white mb-6 uppercase italic">HEALTH ADVICE</h1><p className="text-sm text-white/20 font-bold italic uppercase tracking-[0.3em] font-mono border-t border-white/5 pt-8 max-w-xs mx-auto">EXPOSURE SCORE: <span className="text-white">{activities.reduce((s,a)=>s+a.exposure,0).toFixed(0)}</span></p></div>
             {analyzing ? (<div className="flex flex-col items-center py-24"><div className="relative mb-10"><RefreshCw className="w-16 h-16 text-emerald-500 animate-spin" /><div className="absolute inset-0 bg-emerald-500 blur-2xl opacity-20 animate-pulse"></div></div><span className="text-xs font-black tracking-[0.5em] text-white/30 uppercase animate-pulse">Scanning data matrix...</span></div>) : (
                <div className="grid grid-cols-1 gap-10">{getAdvice().map((rec, i) => (
                      <div key={i} className="p-12 rounded-[3.5rem] bg-white/5 border border-white/5 hover:border-emerald-500/30 backdrop-blur-3xl flex flex-col md:flex-row items-center gap-10 group transition-all duration-700 hover:bg-white/[0.08] relative overflow-hidden"><div className="absolute top-0 left-0 w-[3px] h-full bg-emerald-500/0 group-hover:bg-emerald-500 transition-all duration-700"></div><div className="w-28 h-28 rounded-3xl bg-emerald-500/5 flex items-center justify-center border border-emerald-500/10 shrink-0 group-hover:scale-110 transition-all shadow-2xl"><rec.icon className="w-12 h-12 text-emerald-500" /></div><div><h3 className="text-3xl font-black text-white uppercase tracking-tight mb-4 group-hover:text-emerald-500 transition-all italic">{rec.title}</h3><p className="text-2xl text-white/40 font-medium leading-relaxed italic border-l-4 border-white/5 pl-10 group-hover:border-emerald-500/20 transition-all">{rec.text}</p></div></div>
                   ))}</div>)}
          </div></main></div>);
  };
  
export const ProfilePage = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen">
           <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6 backdrop-blur-xl border-b border-white/5 bg-white/5">
            <div className="max-w-7xl mx-auto flex items-center justify-between"><Button variant="ghost" onClick={() => navigate('/dashboard')} className="h-9 w-9 rounded-full p-0 flex items-center justify-center border border-white/5 bg-white/5"><ArrowLeft className="w-4 h-4 text-white/50" /></Button><span className="text-xl font-black tracking-tighter text-white uppercase italic">IDENTITY</span></div>
          </header>
          <main className="pt-32 pb-40 px-8 animate-in fade-in duration-1000"><div className="max-w-4xl mx-auto text-center md:text-left"><div className="flex flex-col md:flex-row items-center gap-10 mb-20"><div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-emerald-500 to-indigo-600 p-1"><div className="w-full h-full rounded-2xl bg-[#050505] flex items-center justify-center text-white text-5xl font-black tracking-tighter">VK</div></div><div><h1 className="text-5xl font-black text-white mb-2 tracking-tighter uppercase italic">VISHWAS KASHYAP</h1><div className="text-[10px] font-black tracking-[0.4em] text-emerald-500 uppercase">SYSTEM ARCHITECT</div></div></div>
                <div className="p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl opacity-40 grayscale"><h2 className="text-2xl font-black text-white tracking-widest uppercase mb-10 italic">ACCOUNT SETTINGS</h2><div className="grid grid-cols-1 sm:grid-cols-2 gap-10"><div className="flex items-center justify-between"><div><div className="text-xl font-black text-white uppercase italic">Security</div><div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">Status: Active</div></div><div className="w-10 h-5 bg-emerald-600 rounded-full"></div></div><div className="flex items-center justify-between"><div><div className="text-xl font-black text-white uppercase italic">Privacy</div><div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">Status: Locked</div></div><div className="w-10 h-5 bg-white/10 rounded-full"></div></div></div></div></div></main></div>
    );
};

export const AboutPage = () => {
    const navigate = useNavigate();
    return (
      <div className="min-h-screen">
         <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6 backdrop-blur-xl border-b border-white/5 bg-white/5">
          <div className="max-w-7xl mx-auto flex items-center justify-between"><Button variant="ghost" onClick={() => navigate('/dashboard')} className="h-9 w-9 rounded-full p-0 flex items-center justify-center border border-white/5 bg-white/5"><ArrowLeft className="w-4 h-4 text-white/50" /></Button><span className="text-xl font-black tracking-tighter text-white uppercase italic">PROTOCOL</span></div>
        </header>
        <main className="pt-32 pb-40 px-8 animate-in fade-in duration-1000"><div className="max-w-4xl mx-auto text-center"><div className="flex items-center justify-center gap-6 mb-8 mx-auto">
              <div className="w-16 h-16 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)]"><Trees className="w-8 h-8 text-emerald-500 animate-sway" /></div>
              <div className="w-20 h-20 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shadow-2xl scale-110"><Leaf className="w-10 h-10 text-emerald-500" /></div>
              <div className="w-16 h-16 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)]"><TreePine className="w-8 h-8 text-emerald-500 animate-sway" /></div>
            </div>
              <h1 className="text-6xl font-black tracking-tighter text-white mb-6 uppercase italic">EcoLens v1.2</h1><p className="text-2xl text-white/20 leading-relaxed font-bold italic mb-24">"Monitoring the very air you breathe."</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                <div className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl h-full relative overflow-hidden group"><div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-20 transition-all duration-700"><Trees className="w-32 h-32 text-emerald-500 animate-sway" /></div><h3 className="text-2xl font-black text-white mb-4 uppercase italic">Direct Analysis</h3><p className="text-lg text-white/30 leading-relaxed font-bold italic">Check exactly how air pollution affects your health in real time.</p></div>
                <div className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl h-full relative overflow-hidden group"><div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-20 transition-all duration-700"><Sprout className="w-32 h-32 text-emerald-500 animate-sway" /></div><h3 className="text-2xl font-black text-white mb-4 uppercase italic">Real Maps</h3><p className="text-lg text-white/30 leading-relaxed font-bold italic">High-accuracy location data keeps you updated on every street corner.</p></div>
              </div></div></main></div>
    );
};

export const NotFoundPage = () => (<div className="min-h-screen flex flex-col items-center justify-center p-8 bg-transparent text-center"><h1 className="text-[120px] font-black text-white/10 mb-4 uppercase italic">404</h1><p className="text-3xl font-black text-white uppercase tracking-[0.4em] mb-12 italic">Lost in Space</p><a href="/" className="px-10 py-5 rounded-2xl border border-white/10 text-white font-black uppercase tracking-tight hover:bg-white hover:text-black transition-all shadow-2xl">GO HOME</a></div>);

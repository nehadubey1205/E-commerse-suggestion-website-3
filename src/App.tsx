import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  MapPin, 
  Wallet, 
  Calendar, 
  Sparkles, 
  ChevronRight, 
  ExternalLink, 
  ArrowRight,
  ShoppingBag,
  Palmtree,
  Camera,
  Coffee,
  Moon,
  Wind,
  Info,
  Download,
  Bookmark,
  RefreshCw,
  Clock
} from "lucide-react";
import { generateVacayWardrobe, StylingResult, OutfitLook } from "./services/gemini";

// --- Types & Constants ---

type ViewState = "home" | "loading" | "results";

const VIBES = [
  "Luxury", "Minimal", "Beachy", "Streetwear", "Romantic", "Korean Aesthetic", "European Chic"
];

const SEASONS = ["Summer", "Winter", "Monsoon"];

const BUDGET_PRESETS = [
  { label: "Budget", value: 10000, color: "bg-green-100" },
  { label: "Mid-Range", value: 35000, color: "bg-blue-100" },
  { label: "Premium", value: 75000, color: "bg-purple-100" },
  { label: "Ultra Luxury", value: 150000, color: "bg-amber-100" },
];

// --- Helpers ---

const getShoppingLink = (platform: string, itemType: string, brand: string) => {
  const query = encodeURIComponent(`${brand} ${itemType}`);
  switch (platform) {
    case "Myntra": return `https://www.myntra.com/${query}`;
    case "Ajio": return `https://www.ajio.com/search/?text=${query}`;
    case "Tata CLiQ": return `https://www.tatacliq.com/search/?searchCategory=all&text=${query}`;
    case "Nykaa Fashion": return `https://www.nykaafashion.com/search?q=${query}`;
    case "H&M India": return `https://www2.hm.com/en_in/search-results.html?q=${query}`;
    case "Zara India": return `https://www.zara.com/in/en/search?searchTerm=${query}`;
    default: return `https://www.google.com/search?q=${query}+india+shopping`;
  }
};

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-white/50 backdrop-blur-md border-b border-gray-100">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-luxury-black flex items-center justify-center rounded-sm">
        <span className="text-white font-serif font-bold italic">V</span>
      </div>
      <h1 className="text-xl font-serif font-bold tracking-tight uppercase">Vacay Vogue</h1>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
      <a href="#" className="hover:text-gold-soft transition-colors">Trends</a>
      <a href="#" className="hover:text-gold-soft transition-colors">Aesthetics</a>
      <a href="#" className="hover:text-gold-soft transition-colors">My Wardrobes</a>
    </div>
    <button className="px-5 py-2 bg-luxury-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gold-soft transition-all rounded-sm">
      Sign In
    </button>
  </nav>
);

export default function App() {
  const [view, setView] = useState<ViewState>("home");
  const [destination, setDestination] = useState("");
  const [vibe, setVibe] = useState(VIBES[0]);
  const [budget, setBudget] = useState(35000);
  const [duration, setDuration] = useState(5);
  const [season, setSeason] = useState(SEASONS[0]);
  const [customPrompt, setCustomPrompt] = useState("");
  const [result, setResult] = useState<StylingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);

  const handleStyleMe = async () => {
    if (!destination) return;
    setView("loading");
    setError(null);
    try {
      const data = await generateVacayWardrobe({
        destination,
        vibe,
        budget,
        duration,
        season,
        customPrompt
      });
      setResult(data);
      setView("results");
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Styling failed");
      setView("home");
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Airport": return <Wind className="w-5 h-5 text-gold-soft" />;
      case "Breakfast / Cafe": return <Coffee className="w-5 h-5 text-gold-soft" />;
      case "Beach / Day": return <Palmtree className="w-5 h-5 text-gold-soft" />;
      case "Sightseeing": return <Camera className="w-5 h-5 text-gold-soft" />;
      case "Dinner Date": return <Sparkles className="w-5 h-5 text-gold-soft" />;
      case "Party / Night-out": return <Moon className="w-5 h-5 text-gold-soft" />;
      default: return <ShoppingBag className="w-5 h-5 text-gold-soft" />;
    }
  };

  return (
    <div className="min-h-screen bg-luxury-beige selection:bg-gold-soft selection:text-white">
      <Navbar />

      <main className="pt-24 pb-20">
        <AnimatePresence mode="wait">
          {view === "home" && (
            <motion.section 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-6xl mx-auto px-6 py-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="text-gold-soft font-medium tracking-[0.2em] uppercase text-xs">AI-Powered Fashion Intelligence</span>
                    <h2 className="text-6xl md:text-7xl font-serif font-bold text-luxury-black leading-tight mt-4 italic">
                      Your AI <br /> 
                      <span className="not-italic">Vacation Stylist</span>
                    </h2>
                    <p className="text-gray-500 text-lg max-w-md mt-6 leading-relaxed">
                      Plan your entire vacation wardrobe in seconds. Curated for Indian travelers, inspired by the pages of Vogue.
                    </p>
                  </motion.div>

                  <div className="space-y-6 bg-white p-8 rounded-sm shadow-xl editorial-shadow border border-gray-100">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Destination & Vibe</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                        <input 
                          type="text" 
                          placeholder="e.g. Santorini Summer, Udaipur Wedding, Paris Chic..."
                          className="w-full pl-12 pr-4 py-4 bg-luxury-beige border-none focus:ring-1 focus:ring-gold-soft rounded-sm text-sm"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Vibe Aesthetic</label>
                        <select 
                          className="w-full px-4 py-3 bg-luxury-beige border-none focus:ring-1 focus:ring-gold-soft rounded-sm text-sm"
                          value={vibe}
                          onChange={(e) => setVibe(e.target.value)}
                        >
                          {VIBES.map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Season</label>
                        <select 
                          className="w-full px-4 py-3 bg-luxury-beige border-none focus:ring-1 focus:ring-gold-soft rounded-sm text-sm"
                          value={season}
                          onChange={(e) => setSeason(e.target.value)}
                        >
                          {SEASONS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Budget (₹{budget.toLocaleString()})</label>
                        <div className="flex gap-2">
                          {BUDGET_PRESETS.map(p => (
                            <button 
                              key={p.label}
                              onClick={() => setBudget(p.value)}
                              className={`text-[8px] px-2 py-1 rounded-full uppercase font-bold transition-all ${budget === p.value ? 'bg-gold-soft text-white' : 'bg-gray-100 text-gray-500'}`}
                            >
                              {p.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <input 
                        type="range" min="3000" max="200000" step="1000"
                        className="w-full accent-gold-soft"
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Duration (Days)</label>
                        <div className="flex items-center gap-4 bg-luxury-beige px-4 py-3 rounded-sm">
                          <button onClick={() => setDuration(Math.max(1, duration-1))} className="text-gold-soft font-bold">-</button>
                          <span className="text-sm font-medium w-6 text-center">{duration}</span>
                          <button onClick={() => setDuration(duration+1)} className="text-gold-soft font-bold">+</button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Instructions (Optional)</label>
                        <input 
                          type="text"
                          placeholder="e.g. Sustainable only..." 
                          className="w-full px-4 py-3 bg-luxury-beige border-none focus:ring-1 focus:ring-gold-soft rounded-sm text-xs italic"
                          value={customPrompt}
                          onChange={(e) => setCustomPrompt(e.target.value)}
                        />
                      </div>
                    </div>

                    <button 
                      onClick={handleStyleMe}
                      disabled={!destination}
                      className="w-full py-5 bg-luxury-black text-white font-bold uppercase tracking-widest hover:bg-gold-soft transition-all rounded-sm flex items-center justify-center gap-3 group disabled:opacity-50"
                    >
                      <span>Style Me</span>
                      <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
                    </button>
                  </div>
                  
                  {error && (
                    <p className="text-red-500 text-xs italic text-center mt-4">Error: {error}</p>
                  )}
                </div>

                <div className="hidden lg:block relative">
                  <div className="aspect-[4/5] bg-gray-200 rounded-sm overflow-hidden shadow-2xl relative z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000" 
                      alt="Fashion Editorial" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-black/10 hover:bg-black/0 transition-all" />
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-full h-full border border-gold-soft -z-0 translate-x-2 translate-y-2 opacity-50" />
                  <div className="absolute top-10 -left-6 bg-white p-4 shadow-lg border border-gray-100 max-w-[200px]">
                    <p className="text-[10px] font-serif italic text-gray-600">"Fashion is part of the daily air and it changes all the time, with all the events."</p>
                    <p className="text-[8px] font-bold uppercase tracking-widest text-gold-soft mt-2">— Diana Vreeland</p>
                  </div>
                </div>
              </div>

              {/* Trending Section */}
              <div className="mt-32 pt-20 border-t border-gray-200">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h3 className="text-4xl font-serif font-bold italic">Trending Aesthetics</h3>
                    <p className="text-gray-400 text-xs mt-2 uppercase tracking-widest">Global Inspiration, Local Availability</p>
                  </div>
                  <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-soft border-b border-gold-soft pb-1 hover:text-luxury-black hover:border-luxury-black transition-all">
                    View All <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { name: "Old Money", img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=500" },
                    { name: "Y2K Street", img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=500" },
                    { name: "Indie Chic", img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=500" },
                    { name: "Desert Luxe", img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=500" }
                  ].map((item, i) => (
                    <motion.div 
                      key={item.name}
                      whileHover={{ y: -10 }}
                      className="group cursor-pointer"
                    >
                      <div className="aspect-[3/4] overflow-hidden rounded-sm relative mb-4">
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                        <div className="absolute inset-0 bg-luxury-black/20 group-hover:bg-transparent" />
                      </div>
                      <h4 className="font-serif font-bold text-lg">{item.name}</h4>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Explore Wardrobe</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {view === "loading" && (
            <motion.section 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center space-y-12"
            >
              <div className="relative">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="w-32 h-32 border-l border-gold-soft rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-gold-soft animate-pulse" />
                </div>
              </div>
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-serif italic text-luxury-black">Refining the Silhouettes</h2>
                <p className="text-gray-400 uppercase tracking-[0.3em] text-[10px] animate-pulse">Our AI Stylist is curating your {destination} wardrobe...</p>
              </div>
              <div className="flex gap-4">
                {["Analyzing Climate", "Checking Inventory", "Curating Tiers"].map((step, i) => (
                  <motion.div 
                    key={step} 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    transition={{ delay: i * 0.5 }}
                    className="flex items-center gap-2 border border-gray-100 px-4 py-2 rounded-full"
                  >
                    <div className="w-1 h-1 bg-gold-soft rounded-full" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{step}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {view === "results" && result && (
            <motion.section 
              key="results"
              ref={resultsRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-7xl mx-auto px-6 py-12"
            >
              {/* Results Header */}
              <div className="mb-20 text-center relative">
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-gray-50 uppercase tracking-[0.5em] text-9xl font-bold font-serif opacity-10 pointer-events-none">
                  VOGUE
                </div>
                <div className="relative z-10">
                   <div className="flex items-center justify-center gap-4 mb-4">
                    <button 
                      onClick={() => setView("home")}
                      className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-gold-soft flex items-center gap-2"
                    >
                      <RefreshCw className="w-3 h-3" /> Start Over
                    </button>
                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-soft">{result.vibe}</span>
                  </div>
                  <h2 className="text-6xl md:text-8xl font-serif font-bold text-luxury-black mb-6">
                    {result.destination}
                  </h2>
                  <div className="flex flex-wrap justify-center gap-3">
                    {result.palette.map((color, i) => (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1 * i }}
                        key={color} 
                        className="w-10 h-10 rounded-full border border-white shadow-sm flex items-center justify-center group relative cursor-help" 
                        style={{ backgroundColor: color }}
                      >
                        <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-all text-[8px] font-bold uppercase tracking-widest bg-white px-2 py-1 shadow-sm rounded-sm z-50">{color}</span>
                        {i === 0 && <span className="text-[8px] font-bold text-white uppercase tracking-tighter opacity-50">Main</span>}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Summary Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                <div className="bg-white border border-gray-100 p-8 flex flex-col items-center text-center space-y-4 editorial-shadow rounded-sm relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gold-soft transform -translate-x-full group-hover:translate-x-0 transition-transform" />
                  <div className="w-12 h-12 bg-luxury-beige rounded-full flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-gold-soft" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Compliance Budget</p>
                    <p className="text-2xl font-serif font-bold italic mt-1">₹{budget.toLocaleString()}</p>
                  </div>
                </div>
                <div className="bg-white border border-gray-100 p-8 flex flex-col items-center text-center space-y-4 editorial-shadow rounded-sm relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gold-soft transform -translate-x-full group-hover:translate-x-0 transition-transform" />
                  <div className="w-12 h-12 bg-luxury-beige rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-gold-soft" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Trip Duration</p>
                    <p className="text-2xl font-serif font-bold italic mt-1">{duration} Styled Days</p>
                  </div>
                </div>
                <div className="bg-white border border-gray-100 p-8 flex flex-col items-center text-center space-y-4 editorial-shadow rounded-sm relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gold-soft transform -translate-x-full group-hover:translate-x-0 transition-transform" />
                  <div className="w-12 h-12 bg-luxury-beige rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-gold-soft" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Curated By</p>
                    <p className="text-2xl font-serif font-bold italic mt-1 uppercase text-[10px] tracking-[0.2em] pt-2">Gemini Pro Vogue Engine</p>
                  </div>
                </div>
              </div>

              {/* Wardrobe Breakdown */}
              <div className="space-y-32">
                {result.wardrobe.map((look, index) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    key={look.category}
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                  >
                    <div className={`lg:col-span-5 space-y-8 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-luxury-black text-white flex items-center justify-center rounded-sm">
                          {getCategoryIcon(look.category)}
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-gold-soft">{look.category}</span>
                          <h3 className="text-4xl font-serif font-bold leading-tight">{look.title}</h3>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 leading-relaxed italic border-l-2 border-gold-soft pl-6">
                        {look.description}
                      </p>

                      <div className="space-y-4">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Outfit Components</p>
                        <div className="space-y-4">
                          {look.items.map((item, i) => (
                            <div key={i} className="bg-white p-4 border border-gray-100 rounded-sm hover:shadow-md transition-shadow group">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h4 className="text-xs font-bold uppercase tracking-widest text-luxury-black">{item.brand}</h4>
                                  <p className="text-sm text-gray-500 font-medium">{item.type}</p>
                                  <div className="flex items-center gap-2 mt-2">
                                    <span className="text-[10px] text-gold-soft font-bold italic">{item.platform}</span>
                                    <span className="w-1 h-1 bg-gray-200 rounded-full" />
                                    <span className="text-[10px] text-gray-400 font-bold">{item.price}</span>
                                  </div>
                                </div>
                                <a 
                                  href={getShoppingLink(item.platform, item.type, item.brand)} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="w-10 h-10 bg-luxury-beige flex items-center justify-center rounded-full hover:bg-gold-soft hover:text-white transition-all overflow-hidden"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </a>
                              </div>
                              
                              {/* Alternatives */}
                              <div className="mt-4 pt-4 border-t border-gray-50 hidden group-hover:block animate-in fade-in slide-in-from-top-1">
                                <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Editor's Alternatives</p>
                                <div className="grid grid-cols-3 gap-2">
                                  {item.alternatives.map((alt, j) => (
                                    <a 
                                      key={j} 
                                      href={getShoppingLink(item.platform, item.type, alt.brand)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[10px] p-2 bg-luxury-beige/50 rounded-sm hover:bg-gold-soft/10 text-center"
                                    >
                                      <span className="block font-bold truncate">{alt.brand}</span>
                                      <span className="block text-[8px] text-gray-400">{alt.tier}</span>
                                    </a>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-gold-soft/5 p-6 border border-gold-soft/10 rounded-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <Info className="w-4 h-4 text-gold-soft" />
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-soft">Fashion Editor's Tip</p>
                        </div>
                        <p className="text-sm font-serif italic text-luxury-black/80">{look.fashionTip}</p>
                      </div>
                    </div>

                    <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="aspect-[16/9] bg-gray-100 rounded-sm overflow-hidden shadow-2xl relative group">
                        {/* Placeholder for editorial imagery based on vibe/category */}
                        <img 
                          src={`https://source.unsplash.com/1600x900/?fashion,${look.category.split(' ')[0]},${vibe},luxury`} 
                          alt={look.title}
                          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-12 translate-y-4 group-hover:translate-y-0 transition-transform">
                          <p className="text-white/50 text-xs uppercase tracking-[0.4em] font-bold mb-2">ESTIMATED TOTAL</p>
                          <p className="text-white text-5xl font-serif font-bold italic">{look.estimatedTotal}</p>
                        </div>
                      </div>
                      
                      <div className="mt-8 flex justify-between items-center px-4">
                        <div className="flex gap-4">
                          <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-gold-soft transition-colors">
                            <Bookmark className="w-3 h-3" /> Save Look
                          </button>
                        </div>
                        <p className="text-[10px] text-gray-400 font-medium italic">Shot on location: Vogue Digital Studio</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Capsule Advice Footer */}
              <div className="mt-40 pt-20 border-t border-gray-200">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                  <div className="w-16 h-16 bg-luxury-black text-white rounded-full flex items-center justify-center mx-auto">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h3 className="text-5xl font-serif font-bold italic">The Capsule Strategy</h3>
                  <p className="text-xl text-gray-600 leading-relaxed font-serif">
                    "{result.capsuleAdvice}"
                  </p>
                  <div className="flex justify-center gap-6 pt-8">
                    <button className="px-8 py-4 bg-luxury-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gold-soft transition-all rounded-sm flex items-center gap-3">
                      <Download className="w-4 h-4" /> Download PDF Wardrobe
                    </button>
                    <button className="px-8 py-4 bg-white border border-gray-100 text-luxury-black text-xs font-bold uppercase tracking-widest hover:border-gold-soft transition-all rounded-sm flex items-center gap-3">
                      <ShoppingBag className="w-4 h-4" /> Buy All Essentials
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-gray-100 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-serif font-bold tracking-tight uppercase">Vacay Vogue AI</h1>
            <span className="text-[10px] font-bold border border-gold-soft text-gold-soft px-2 py-0.5 rounded-full uppercase">Alpha</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <a href="#" className="hover:text-gold-soft underline-offset-4 hover:underline">Privacy</a>
            <a href="#" className="hover:text-gold-soft underline-offset-4 hover:underline">Editorial Ethics</a>
            <a href="#" className="hover:text-gold-soft underline-offset-4 hover:underline">Contact Stylists</a>
          </div>
          <p className="text-[10px] text-gray-400 font-medium">© 2026 Crafted for the Modern Indian Traveler.</p>
        </div>
      </footer>
    </div>
  );
}


import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import LyricGenerator from './components/LyricGenerator';
import { PRODUCTS, SOCIAL_LINKS, SERVICES, GENRES } from './constants';
import { Product, CartItem } from './types';
import { 
  Instagram, Facebook, Youtube, Music, ArrowRight, Play, Pause, ExternalLink, 
  Disc, Mic2, Settings2, Headphones, Phone, Mail, Sparkles, MapPin, 
  ShoppingCart, ChevronLeft, CreditCard, Globe, PlayCircle, HeadphonesIcon, Radio,
  Calendar, User, MailCheck, Send, CheckCircle2
} from 'lucide-react';

const AnnouncementBar = () => (
  <div className="bg-red-600 text-white py-2 overflow-hidden whitespace-nowrap border-b border-red-700">
    <div className="flex animate-marquee">
      {[...Array(10)].map((_, i) => (
        <span key={i} className="oswald font-black uppercase tracking-[0.3em] text-[10px] mx-12">
          BOOK YOUR SESSION: 0702838224 — SOUND BOX RECORDS KONGE POSTER ROAD — BEXX NATION GEAR RESTOCKED —
        </span>
      ))}
    </div>
  </div>
);

const MiniPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = { name: "Mbigatamu nga tebiwera", artist: "Kim*C" };

  const toggle = () => {
    if (isPlaying) audioRef.current?.pause();
    else audioRef.current?.play();
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[45] bg-black text-white p-4 shadow-2xl border border-white/10 flex items-center gap-4 animate-in slide-in-from-left-8 duration-700">
      <audio ref={audioRef} src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />
      <button onClick={toggle} className="w-12 h-12 bg-red-600 flex items-center justify-center hover:bg-white hover:text-red-600 transition-all">
        {isPlaying ? <Pause size={20} fill="currentColor"/> : <Play size={20} fill="currentColor" className="ml-1"/>}
      </button>
      <div className="pr-4">
        <p className="text-[10px] font-black uppercase tracking-widest text-red-600">Streaming Now</p>
        <p className="oswald text-sm font-bold uppercase truncate max-w-[140px]">{track.name}</p>
      </div>
    </div>
  );
};

const HomePage: React.FC<{ onAddToCart: (p: Product) => void, onNavigate: (page: string) => void, onProductSelect: (p: Product) => void }> = ({ onAddToCart, onNavigate, onProductSelect }) => {
  return (
    <div className="space-y-0">
      <section className="relative h-[95vh] bg-black overflow-hidden flex items-center justify-center pt-20">
        <img 
          src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale"
          alt="Studio Background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        
        <div className="relative z-10 w-full max-w-7xl px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative group max-w-md w-full">
              <div className="absolute inset-0 bg-red-600 blur-[100px] opacity-30 group-hover:opacity-50 transition-opacity" />
              <div className="relative z-10 p-2 bg-white shadow-2xl transform -rotate-2 group-hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full aspect-[3/4] object-cover border-[8px] border-black grayscale group-hover:grayscale-0"
                  alt="Kim*C Main Profile"
                />
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 space-y-12 text-center lg:text-left text-white">
            <div className="space-y-4">
              <p className="oswald text-sm font-bold tracking-[0.6em] text-red-600 uppercase">Producer Kim C Presents</p>
              <h1 className="oswald text-8xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8]">
                SOUND BOX<br/><span className="text-red-600 italic">RECORDS</span>
              </h1>
              <p className="oswald text-2xl font-bold uppercase tracking-widest mt-6 opacity-40 italic">@ Promotional Fee</p>
            </div>
            <ul className="oswald space-y-3 text-2xl font-bold tracking-tight opacity-90 uppercase flex flex-col items-center lg:items-start">
              <li className="flex items-center gap-4"><span className="w-3 h-3 bg-red-600 rounded-full" /> Music Production</li>
              <li className="flex items-center gap-4"><span className="w-3 h-3 bg-red-600 rounded-full" /> Music Promotion</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-8 justify-center lg:justify-start">
              <button onClick={() => onNavigate('studio')} className="bg-red-600 text-white px-12 py-7 font-black uppercase tracking-[0.3em] text-xs hover:bg-white hover:text-red-600 transition-all flex items-center justify-center gap-4 active:scale-95 shadow-2xl">
                BOOK YOUR SESSION <ArrowRight size={18}/>
              </button>
              <div className="bg-white/5 backdrop-blur-md p-6 border border-white/10 text-left">
                <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">WhatsApp & Direct Call</p>
                <p className="oswald text-4xl font-black tracking-widest">0702838224</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-red-600 py-12 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-16 overflow-x-auto no-scrollbar">
          {GENRES.map(g => (
            <span key={g} className="oswald text-6xl font-black text-white/30 hover:text-white transition-all cursor-default whitespace-nowrap italic">{g}</span>
          ))}
        </div>
      </section>

      <section className="bg-white py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24 space-y-4">
            <p className="text-red-600 font-black uppercase tracking-[0.5em] text-[10px]">What We Offer</p>
            <h2 className="oswald text-7xl font-black uppercase tracking-tighter italic">STUDIO SERVICES</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-100 border border-gray-100 shadow-2xl">
            {SERVICES.map(s => (
              <div key={s.id} className="bg-white p-12 hover:bg-black hover:text-white transition-all group flex flex-col justify-between h-80">
                <div>
                  <div className="w-12 h-12 bg-red-600 text-white flex items-center justify-center mb-8"><Mic2 size={24} /></div>
                  <h3 className="oswald text-4xl font-black uppercase mb-4 leading-tight">{s.name}</h3>
                  <p className="text-gray-400 group-hover:text-gray-300 font-medium italic">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="text-white space-y-12">
            <h2 className="oswald text-7xl font-black uppercase tracking-tighter italic">KONGE<br/><span className="text-red-600">POSTER ROAD</span></h2>
            <div className="space-y-8 bg-white/5 p-10 border border-white/10">
              <div className="flex items-center gap-8">
                <div className="p-5 bg-red-600 text-white"><MapPin size={32}/></div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-red-600">Location</p>
                  <p className="oswald text-3xl font-black">Konge Poster Road, Kampala</p>
                </div>
              </div>
              <button className="w-full bg-white text-black py-6 font-black uppercase tracking-widest text-xs hover:bg-red-600 hover:text-white transition-all">OPEN MAPS</button>
            </div>
          </div>
          <div className="aspect-square md:aspect-video lg:aspect-square bg-gray-900 border border-white/10 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-30 grayscale" />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center animate-pulse"><MapPin size={40} className="text-white" /></div>
              <p className="oswald text-2xl font-black uppercase text-white">SOUND BOX RECORDS</p>
            </div>
          </div>
        </div>
      </section>
      <LyricGenerator />
    </div>
  );
};

const BookingForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="bg-black text-white p-8 md:p-16 border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
        <Mic2 size={200} />
      </div>

      <div className="relative z-10">
        <div className="mb-12">
          <h2 className="oswald text-5xl font-black uppercase italic tracking-tighter">SECURE YOUR SESSION</h2>
          <p className="text-gray-500 font-bold uppercase tracking-[0.4em] text-[10px] mt-2">SOUND BOX RECORDS RESERVATION SYSTEM</p>
        </div>

        {isSuccess ? (
          <div className="py-20 text-center space-y-6 animate-in zoom-in-95 duration-500">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-green-600 text-white rounded-full flex items-center justify-center">
                <CheckCircle2 size={40} />
              </div>
            </div>
            <h3 className="oswald text-4xl font-black uppercase">BOOKING RECEIVED!</h3>
            <p className="text-gray-400 font-medium italic">Our management team will contact you shortly to confirm your session.</p>
            <button onClick={() => setIsSuccess(false)} className="text-red-600 font-black uppercase tracking-widest text-[10px] underline underline-offset-8">Book another session</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-red-600 flex items-center gap-2">
                  <User size={12}/> Full Name
                </label>
                <input required type="text" placeholder="YOUR NAME" className="w-full bg-transparent border-b border-white/20 focus:border-red-600 outline-none py-3 text-xl font-bold uppercase oswald transition-colors" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-red-600 flex items-center gap-2">
                  <MailCheck size={12}/> Email Address
                </label>
                <input required type="email" placeholder="EMAIL@EXAMPLE.COM" className="w-full bg-transparent border-b border-white/20 focus:border-red-600 outline-none py-3 text-xl font-bold uppercase oswald transition-colors" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-red-600 flex items-center gap-2">
                  <Phone size={12}/> Phone Number
                </label>
                <input required type="tel" placeholder="+256 7XX XXX XXX" className="w-full bg-transparent border-b border-white/20 focus:border-red-600 outline-none py-3 text-xl font-bold uppercase oswald transition-colors" />
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-red-600 flex items-center gap-2">
                  <Calendar size={12}/> Preferred Date
                </label>
                <input required type="date" className="w-full bg-transparent border-b border-white/20 focus:border-red-600 outline-none py-3 text-xl font-bold uppercase oswald transition-colors [color-scheme:dark]" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-red-600 flex items-center gap-2">
                  <Settings2 size={12}/> Service Type
                </label>
                <select required className="w-full bg-black border-b border-white/20 focus:border-red-600 outline-none py-3 text-xl font-bold uppercase oswald transition-colors appearance-none">
                  <option value="">SELECT SERVICE</option>
                  {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name.toUpperCase()}</option>)}
                </select>
              </div>
              <div className="pt-4">
                <button 
                  disabled={isSubmitting}
                  type="submit" 
                  className="w-full bg-red-600 text-white py-6 font-black uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-red-600 transition-all flex items-center justify-center gap-4 active:scale-95 disabled:opacity-50"
                >
                  {isSubmitting ? 'PROCESSING...' : (
                    <>
                      BOOK NOW <Send size={18} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

const StudioPage: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="relative h-[60vh] bg-black overflow-hidden flex items-center justify-center pt-20">
        <img 
          src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale"
          alt="Studio Background"
        />
        <div className="relative z-10 text-center space-y-6">
          <p className="oswald text-sm font-bold tracking-[0.6em] text-red-600 uppercase">Sound Box Records</p>
          <h1 className="oswald text-8xl md:text-9xl font-black uppercase tracking-tighter leading-none text-white italic">THE LAB</h1>
          <div className="h-2 w-40 bg-red-600 mx-auto" />
        </div>
      </section>

      <section className="py-32 max-w-7xl mx-auto px-6 space-y-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4 space-y-12">
            <div className="space-y-4">
              <h2 className="oswald text-7xl font-black uppercase tracking-tighter leading-none italic">WORLD CLASS <br/>ENGINEERING</h2>
              <p className="text-gray-400 text-lg leading-relaxed italic max-w-sm">
                From vocal training to final mastering, Sound Box Records provides a complete ecosystem for the modern recording artist.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <CheckCircle2 className="text-red-600" size={20} />
                <span className="oswald font-black uppercase tracking-widest text-sm">Professional Gear</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle2 className="text-red-600" size={20} />
                <span className="oswald font-black uppercase tracking-widest text-sm">Acoustic Treatment</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle2 className="text-red-600" size={20} />
                <span className="oswald font-black uppercase tracking-widest text-sm">Hit Producer @Kim*C</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <BookingForm />
          </div>
        </div>

        <div className="space-y-24">
          <div className="text-center space-y-4">
            <h2 className="oswald text-6xl font-black uppercase tracking-tighter italic">OUR SERVICES</h2>
            <div className="h-1 w-24 bg-red-600 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-100 border border-gray-100 shadow-2xl">
            {SERVICES.map(s => (
              <div key={s.id} className="bg-white p-12 hover:bg-black hover:text-white transition-all group flex flex-col justify-between h-80">
                <div>
                  <div className="w-12 h-12 bg-red-600 text-white flex items-center justify-center mb-8"><Mic2 size={24} /></div>
                  <h3 className="oswald text-4xl font-black uppercase mb-4 leading-tight">{s.name}</h3>
                  <p className="text-gray-400 group-hover:text-gray-300 font-medium italic">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="text-white space-y-12">
            <h2 className="oswald text-7xl font-black uppercase tracking-tighter italic">LOCATION</h2>
            <div className="space-y-8 bg-white/5 p-10 border border-white/10">
              <div className="flex items-center gap-8">
                <div className="p-5 bg-red-600 text-white"><MapPin size={32}/></div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-red-600">Address</p>
                  <p className="oswald text-3xl font-black uppercase">Konge Poster Road, Kampala</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="p-5 bg-red-600 text-white"><Phone size={32}/></div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-red-600">Studio Phone</p>
                  <p className="oswald text-3xl font-black uppercase">0702838224</p>
                </div>
              </div>
            </div>
          </div>
          <div className="aspect-video bg-gray-900 border border-white/10 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-30 grayscale" />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center animate-pulse"><MapPin size={32} className="text-white" /></div>
              <p className="oswald text-xl font-black uppercase tracking-widest text-white">SOUND BOX RECORDS</p>
            </div>
          </div>
        </div>
      </section>
      <LyricGenerator />
    </div>
  );
};

const AboutPage: React.FC = () => {
  const socials = [
    { name: 'Instagram', icon: <Instagram size={32} />, url: SOCIAL_LINKS.instagram, color: 'hover:text-[#E1306C]', handle: '@kimc_ug' },
    { name: 'Facebook', icon: <Facebook size={32} />, url: SOCIAL_LINKS.facebook, color: 'hover:text-[#1877F2]', handle: 'KIM*C Official' },
    { name: 'YouTube', icon: <Youtube size={32} />, url: SOCIAL_LINKS.youtube, color: 'hover:text-[#FF0000]', handle: 'KIM*C UG' },
    { name: 'SoundCloud', icon: <Music size={32} />, url: SOCIAL_LINKS.soundcloud, color: 'hover:text-[#FF5500]', handle: 'Kim C Uganda' },
  ];

  return (
    <div className="pt-40 bg-white">
      <section className="max-w-7xl mx-auto px-6 mb-32 space-y-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative p-3 bg-black transform rotate-1 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1200" 
              className="w-full aspect-[4/5] object-cover grayscale" 
              alt="Kim*C Biography"
            />
            <div className="absolute -bottom-10 -right-10 bg-red-600 text-white p-12 border-[10px] border-black hidden xl:block">
              <h1 className="oswald text-8xl font-black italic uppercase leading-none">THE<br/>ICON</h1>
            </div>
          </div>
          <div className="space-y-12">
            <h2 className="oswald text-8xl font-black uppercase italic">KIM<span className="text-red-600">*</span>C</h2>
            <div className="space-y-8 text-gray-700 text-2xl font-light italic leading-relaxed">
              <p className="first-letter:text-8xl first-letter:font-black first-letter:text-red-600 first-letter:float-left first-letter:mr-4 first-letter:oswald">
                Kamoga Abdul Hakim, known professionally as <strong>Kim*C</strong>, is a revolutionary figure in Ugandan music. Rising from <strong>Kibuli</strong>, he pioneered "Love Afro Dance"—a fusion of soulful African melodies and the power of Dancehall.
              </p>
              <p>
                As the leader of <strong>Sound Box Records</strong> and a key pillar of <strong>Bexx Nation</strong>, Kim*C is the sonic architect behind multi-platinum hits across East Africa.
              </p>
            </div>
            <div className="pt-16 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {[
                { name: 'Spotify', icon: <Disc/>, url: SOCIAL_LINKS.spotify },
                { name: 'Apple', icon: <Music/>, url: SOCIAL_LINKS.appleMusic },
                { name: 'Audiomack', icon: <Globe/>, url: SOCIAL_LINKS.audiomack },
                { name: 'Boomplay', icon: <PlayCircle/>, url: SOCIAL_LINKS.boomplay }
              ].map(s => (
                <a key={s.name} href={s.url} target="_blank" className="flex flex-col items-center gap-2 p-4 bg-gray-50 hover:bg-black hover:text-white transition-all group">
                  <div className="text-black group-hover:text-red-600">{s.icon}</div>
                  <span className="text-[10px] font-black uppercase tracking-widest">{s.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-32 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-20">
          <h2 className="oswald text-6xl font-black uppercase italic">CONNECT WITH THE MOVEMENT</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {socials.map(s => (
              <a key={s.name} href={s.url} target="_blank" className={`bg-white p-12 border border-gray-100 flex flex-col items-center space-y-6 transition-all duration-500 hover:shadow-2xl group ${s.color}`}>
                <div className="text-black group-hover:text-inherit transition-transform transform group-hover:scale-125 group-hover:rotate-6">{s.icon}</div>
                <div className="space-y-1">
                  <p className="oswald text-2xl font-black uppercase text-black group-hover:text-inherit">{s.name}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{s.handle}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="fixed top-0 left-0 right-0 z-50">
        <AnnouncementBar />
        <Header cartCount={cartCount} onCartToggle={() => setIsCartOpen(true)} onNavigate={navigateTo} currentPage={currentPage} />
      </div>

      <main>
        {currentPage === 'home' && <HomePage onAddToCart={addToCart} onNavigate={navigateTo} onProductSelect={(p) => { setSelectedProduct(p); setCurrentPage('product-detail'); }} />}
        {currentPage === 'shop' && (
          <div className="pt-48 pb-32 max-w-7xl mx-auto px-6 space-y-16">
            <h1 className="oswald text-8xl font-black uppercase tracking-tighter italic border-b border-black pb-8">THE VAULT</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
              {PRODUCTS.map(p => (
                <div key={p.id} onClick={() => { setSelectedProduct(p); setCurrentPage('product-detail'); }} className="group cursor-pointer">
                  <div className="aspect-square bg-gray-100 mb-8 overflow-hidden relative"><img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-700"/></div>
                  <h3 className="oswald text-3xl font-black uppercase">{p.name}</h3>
                  <p className="text-red-600 font-black oswald text-xl">{p.price.toLocaleString()} UGX</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'studio' && <StudioPage />}
        {currentPage === 'product-detail' && selectedProduct && (
          <div className="max-w-7xl mx-auto px-6 pt-48 pb-32 min-h-screen">
            <button onClick={() => navigateTo('shop')} className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black mb-20 group"><ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> RETURN TO VAULT</button>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="bg-gray-50 border p-2 shadow-2xl"><img src={selectedProduct.image} className="w-full aspect-square object-cover grayscale" alt={selectedProduct.name} /></div>
              <div className="space-y-12">
                <h1 className="oswald text-8xl font-black uppercase italic tracking-tighter leading-none">{selectedProduct.name}</h1>
                <div className="h-2 w-40 bg-red-600" />
                <p className="oswald text-6xl font-black">{selectedProduct.price.toLocaleString()} UGX</p>
                <p className="text-gray-500 text-xl font-light italic leading-relaxed">{selectedProduct.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
                  <button onClick={() => addToCart(selectedProduct)} className="bg-black text-white py-8 font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition-all flex items-center justify-center gap-4"><ShoppingCart size={18} /> ADD TO CART</button>
                  <button onClick={() => { setCartItems([{ ...selectedProduct, quantity: 1 }]); setIsCheckoutOpen(true); }} className="bg-red-600 text-white py-8 font-black uppercase tracking-widest text-xs hover:bg-black transition-all flex items-center justify-center gap-4"><CreditCard size={18} /> BUY NOW</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <MiniPlayer />

      <footer className="bg-black text-white py-32 mt-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-20">
          <div className="space-y-8">
            <h3 className="oswald text-6xl font-black uppercase italic">SOUND BOX<br/><span className="text-red-600">RECORDS</span></h3>
            <p className="text-gray-500 italic">Konge Poster Road, Kampala. Professional audio engineering and brand consulting.</p>
          </div>
          <div className="space-y-8">
            <p className="oswald text-red-600 font-black uppercase tracking-widest">Session Booking</p>
            <p className="text-5xl font-black oswald">0702838224</p>
          </div>
          <div className="space-y-8">
            <p className="oswald text-red-600 font-black uppercase tracking-widest">Managed By</p>
            <p className="oswald text-4xl font-black">BEXX NATION</p>
          </div>
        </div>
      </footer>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cartItems} onUpdateQuantity={(id, delta) => setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item))} onRemove={(id) => setCartItems(prev => prev.filter(item => item.id !== id))} onViewProduct={(p) => { setSelectedProduct(p); setCurrentPage('product-detail'); setIsCartOpen(false); }} onCheckout={() => { setIsCartOpen(false); setIsCheckoutOpen(true); }} />
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} total={cartTotal} onSuccess={() => setCartItems([])} />
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { generateLyrics } from '../services/gemini';
import { Sparkles, Send, Loader2, Music, Quote } from 'lucide-react';

const LyricGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [mood, setMood] = useState('Energetic');
  const [lyrics, setLyrics] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const moods = ['Energetic', 'Romantic', 'Aggressive', 'Melancholy', 'Inspirational'];

  const handleGenerate = async () => {
    if (!topic) return;
    setIsLoading(true);
    const result = await generateLyrics(mood, topic);
    setLyrics(result || '');
    setIsLoading(false);
  };

  return (
    <section className="bg-black text-white py-32 border-t border-white/10 overflow-hidden relative">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center space-y-6 mb-20">
          <div className="flex justify-center mb-4">
            <div className="bg-red-600 p-4 rounded-none">
              <Sparkles className="text-white" size={32} />
            </div>
          </div>
          <h2 className="oswald text-5xl md:text-7xl font-black uppercase tracking-tighter italic">AI LYRIC LAB</h2>
          <p className="text-gray-500 font-bold uppercase tracking-[0.4em] text-[10px]">CO-WRITE WITH THE SOUND BOX ENGINE</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
          <div className="space-y-8 bg-white/5 p-8 md:p-12 border border-white/10">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-red-600">SONG TOPIC / THEME</label>
              <input 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="E.G. LOVE IN KAMPALA, STREET VIBES, SUCCESS..."
                className="w-full bg-transparent border-b-2 border-white/10 focus:border-red-600 py-4 text-xl md:text-2xl font-black uppercase tracking-tight outline-none transition-colors"
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-red-600">VIBE / MOOD</label>
              <div className="flex flex-wrap gap-4">
                {moods.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMood(m)}
                    className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${
                      mood === m 
                      ? 'bg-red-600 text-white' 
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isLoading || !topic}
              className="w-full bg-white text-black py-6 font-black uppercase tracking-[0.2em] text-xs hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-black"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span>ENGINEERING BARS...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>GENERATE LYRICS</span>
                </>
              )}
            </button>
          </div>

          {lyrics && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="bg-white text-black p-8 md:p-16 relative overflow-hidden">
                <Quote className="absolute top-8 right-8 text-black/5" size={120} />
                <div className="relative z-10 space-y-8">
                  <div className="flex items-center gap-3">
                    <Music className="text-red-600" size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">KIM*C AI COLLAB</span>
                  </div>
                  <pre className="oswald text-2xl md:text-4xl font-black uppercase tracking-tight leading-tight whitespace-pre-wrap italic">
                    {lyrics}
                  </pre>
                  <div className="pt-8 border-t border-black/10 flex justify-between items-center">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400">© SOUND BOX RECORDS LYRIC ENGINE</span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(lyrics);
                        alert('LYRICS COPIED TO CLIPBOARD');
                      }}
                      className="text-[10px] font-black uppercase tracking-widest hover:text-red-600 transition-colors"
                    >
                      COPY BARS
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LyricGenerator;

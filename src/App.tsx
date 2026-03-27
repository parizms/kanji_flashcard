import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Search, 
  GraduationCap,
  LayoutGrid,
  CreditCard,
  Info
} from 'lucide-react';
import { KANJI_DATA } from './constants';
import { KanjiData, JLPTLevel } from './types';

export default function App() {
  const [level, setLevel] = useState<JLPTLevel>('N5');
  const [view, setView] = useState<'flashcards' | 'list'>('flashcards');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredKanji = useMemo(() => {
    return KANJI_DATA.filter(k => k.level === level);
  }, [level]);

  const searchedKanji = useMemo(() => {
    if (!searchQuery) return filteredKanji;
    return filteredKanji.filter(k => 
      k.character.includes(searchQuery) || 
      k.meaning.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [filteredKanji, searchQuery]);

  const currentKanji = searchedKanji[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % searchedKanji.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + searchedKanji.length) % searchedKanji.length);
  };

  const handleLevelChange = (newLevel: JLPTLevel) => {
    setLevel(newLevel);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#212529] font-sans selection:bg-orange-200">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-lg">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Kartu Flash Kanji Pro</h1>
          </div>
          
          <nav className="flex bg-gray-100 p-1 rounded-xl">
            {(['N5', 'N4', 'N3'] as JLPTLevel[]).map((l) => (
              <button
                key={l}
                onClick={() => handleLevelChange(l)}
                className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                  level === l 
                    ? 'bg-white text-orange-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {l}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* View Toggle & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          <div className="flex bg-white border border-gray-200 p-1 rounded-xl shadow-sm">
            <button
              onClick={() => setView('flashcards')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                view === 'flashcards' ? 'bg-orange-50 text-orange-600' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <CreditCard size={18} />
              Kartu Flash
            </button>
            <button
              onClick={() => setView('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                view === 'list' ? 'bg-orange-50 text-orange-600' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <LayoutGrid size={18} />
              Daftar Kanji
            </button>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Cari kanji atau arti..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentIndex(0);
              }}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm"
            />
          </div>
        </div>

        {searchedKanji.length > 0 ? (
          view === 'flashcards' ? (
            <div className="flex flex-col items-center">
              {/* Flashcard Container */}
              <div 
                className="relative w-full max-w-md aspect-[3/4] cursor-pointer perspective-1000"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <motion.div
                  className="w-full h-full relative preserve-3d"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 600, damping: 35, mass: 0.5 }}
                >
                  {/* Front Side */}
                  <div className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center justify-center p-8">
                    <span className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-4">Kanji</span>
                    <div className="text-9xl font-bold text-gray-800 mb-8">{currentKanji.character}</div>
                    <div className="flex items-center gap-2 text-gray-400 animate-pulse">
                      <RotateCcw size={16} />
                      <span className="text-xs font-medium">Klik untuk membalik</span>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div 
                    className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-xl border border-gray-100 flex flex-col p-8 overflow-y-auto"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <div className="mb-6 text-center">
                      <h2 className="text-3xl font-bold text-orange-600 mb-1">{currentKanji.meaning}</h2>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Level {level}</span>
                    </div>

                    <div className="space-y-4">
                      <section>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Cara Baca</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-orange-50 p-3 rounded-xl">
                            <span className="block text-[10px] font-bold text-orange-400 uppercase mb-1">Onyomi</span>
                            <p className="text-sm font-medium text-orange-900">{currentKanji.onyomi.join('、')}</p>
                          </div>
                          <div className="bg-blue-50 p-3 rounded-xl">
                            <span className="block text-[10px] font-bold text-blue-400 uppercase mb-1">Kunyomi</span>
                            <p className="text-sm font-medium text-blue-900">{currentKanji.kunyomi.join('、')}</p>
                          </div>
                        </div>
                      </section>

                      <section>
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Kosakata</h3>
                        <div className="space-y-2">
                          {currentKanji.vocabulary.map((v, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                              <div>
                                <span className="text-lg font-bold text-gray-800 mr-2">{v.word}</span>
                                <span className="text-xs text-gray-500">({v.reading})</span>
                              </div>
                              <span className="text-sm text-gray-600">{v.meaning}</span>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Controls */}
              <div className="mt-12 flex items-center gap-8">
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  className="p-4 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all text-gray-600 hover:text-orange-500"
                >
                  <ChevronLeft size={24} />
                </button>
                <div className="text-sm font-bold text-gray-400">
                  {currentIndex + 1} / {searchedKanji.length}
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="p-4 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all text-gray-600 hover:text-orange-500"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {searchedKanji.map((kanji, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={kanji.id}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl font-bold text-gray-800 group-hover:text-orange-500 transition-colors">
                      {kanji.character}
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-[10px] font-bold text-gray-500 rounded uppercase tracking-wider">
                      {kanji.level}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-700 mb-2">{kanji.meaning}</h3>
                  <div className="space-y-1 mb-4">
                    <p className="text-xs text-gray-500"><span className="font-bold text-orange-400 mr-1">ON:</span> {kanji.onyomi.join(', ')}</p>
                    <p className="text-xs text-gray-500"><span className="font-bold text-blue-400 mr-1">KUN:</span> {kanji.kunyomi.join(', ')}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-50">
                    <div className="text-[10px] font-bold text-gray-400 uppercase mb-2">Contoh</div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">{kanji.vocabulary[0].word}</span>
                      <span className="text-xs text-gray-500">{kanji.vocabulary[0].meaning}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Search size={48} className="mb-4 opacity-20" />
            <p className="text-lg font-medium">Tidak ada kanji yang cocok dengan pencarian Anda.</p>
          </div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="max-w-4xl mx-auto px-4 py-12 border-t border-gray-200 mt-12">
        <div className="flex items-start gap-4 bg-orange-50 p-6 rounded-2xl">
          <Info className="text-orange-500 shrink-0" size={24} />
          <div>
            <h4 className="font-bold text-orange-900 mb-1">Tips Belajar</h4>
            <p className="text-sm text-orange-800/80 leading-relaxed">
              Fokuslah mempelajari <strong>arti</strong> terlebih dahulu, kemudian <strong>kosakata</strong>. 
              Cara baca kanji lebih mudah diingat jika dipelajari melalui kata-kata nyata daripada secara terpisah.
            </p>
          </div>
        </div>
        <p className="text-center text-gray-400 text-xs mt-8">
          © 2026 Kartu Flash Kanji Pro • Kuasai JLPT N5-N3
        </p>
      </footer>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
    </div>
  );
}

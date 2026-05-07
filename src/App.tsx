/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Trophy, 
  Layout, 
  RotateCcw, 
  Volume2, 
  ChevronRight, 
  ChevronLeft,
  Settings2,
  X,
  Home,
  MessageSquare,
  BookText
} from "lucide-react";
import { VOCABULARY, Word, SENTENCES, Sentence, READINGS, ReadingPassage } from "./data/vocabulary";
import { AudioService } from "./lib/AudioService";

// Types
type Mode = "home" | "list" | "flashcard" | "quiz" | "sentence" | "reading";

export default function App() {
  const [mode, setMode] = useState<Mode>("home");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const cats = Array.from(new Set(VOCABULARY.map(v => v.category).filter(Boolean)));
    return ["All", ...cats as string[]];
  }, []);

  const filteredVocab = useMemo(() => {
    if (activeCategory === "All") return VOCABULARY;
    return VOCABULARY.filter(v => v.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F7FF] overflow-x-hidden">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-blue-100 shadow-sm">
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => setMode("home")}
        >
          <div className="w-10 h-10 bg-kahoot-purple rounded-lg flex items-center justify-center text-white font-black text-2xl shadow-md">
            K
          </div>
          <h1 className="font-black text-2xl tracking-tighter text-kahoot-purple drop-shadow-sm hidden sm:block">K-VOCAB</h1>
        </div>
        
        <nav className="flex items-center gap-1 sm:gap-2">
          <NavButton active={mode === "home"} onClick={() => setMode("home")} icon={<Home size={18} />} label="Trang chủ" />
          <NavButton active={mode === "list"} onClick={() => setMode("list")} icon={<BookOpen size={18} />} label="Thư viện" />
          <NavButton active={mode === "flashcard"} onClick={() => setMode("flashcard")} icon={<Layout size={18} />} label="Thẻ" />
          <NavButton active={mode === "sentence"} onClick={() => setMode("sentence")} icon={<RotateCcw size={18} />} label="Ghép câu" />
          <NavButton active={mode === "reading"} onClick={() => setMode("reading")} icon={<Settings2 size={18} />} label="Đọc" />
          <NavButton active={mode === "quiz"} onClick={() => setMode("quiz")} icon={<Trophy size={18} />} label="Test" />
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto p-4 md:p-8 max-w-6xl">
        <AnimatePresence mode="wait">
          {mode === "home" && <HomeView key="home" setMode={setMode} categories={categories} activeCategory={activeCategory} setActiveCategory={setActiveCategory} />}
          {mode === "list" && <ListView key="list" words={filteredVocab} activeCategory={activeCategory} />}
          {mode === "flashcard" && <FlashcardView key="flashcard" words={filteredVocab} activeCategory={activeCategory} />}
          {mode === "quiz" && <QuizView key="quiz" words={filteredVocab} onExit={() => setMode("home")} />}
          {mode === "sentence" && <SentenceView key="sentence" sentences={SENTENCES} onExit={() => setMode("home")} />}
          {mode === "reading" && <ReadingView key="reading" passages={READINGS} onExit={() => setMode("home")} />}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-slate-400 text-sm border-t border-slate-100 italic">
        © 2026 K-Vocab Master — Giao diện Pastel nhẹ nhàng • Học Tiếng Hàn thật vui
      </footer>
    </div>
  );
}

// Components

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all font-black text-sm uppercase tracking-tight ${
        active 
          ? "bg-kahoot-purple text-white shadow-lg scale-105" 
          : "text-slate-500 hover:bg-slate-100"
      }`}
    >
      {icon}
      <span className="hidden lg:inline">{label}</span>
    </button>
  );
}

function HomeView({ setMode, categories, activeCategory, setActiveCategory }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-12 py-10"
    >
      <div className="text-center space-y-4">
        <motion.h2 
          className="text-6xl md:text-8xl font-black text-slate-800 drop-shadow-[0_4px_0_rgba(0,0,0,0.1)] tracking-tighter"
          animate={{ scale: [1, 1.01, 1] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          SẴN SÀNG HỌC CHƯA?
        </motion.h2>
        <p className="text-slate-600 text-xl md:text-3xl max-w-2xl mx-auto italic font-black">
          Chinh phục Tiếng Hàn với 167+ từ vựng phong cách hiện đại!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <BigModeCard 
          color="bg-kahoot-blue" 
          icon={<BookOpen size={48} />} 
          title="Thư viện từ vựng" 
          desc="Xem 167 từ vựng bạn đã có"
          onClick={() => setMode("list")}
        />
        <BigModeCard 
          color="bg-kahoot-purple" 
          icon={<Layout size={48} />} 
          title="Thẻ Flashcards" 
          desc="Ghi nhớ nhanh bằng lật thẻ"
          onClick={() => setMode("flashcard")}
        />
        <BigModeCard 
          color="bg-kahoot-yellow" 
          icon={<MessageSquare size={48} />} 
          title="Ghép câu" 
          desc="Nối các từ thành câu hoàn chỉnh"
          onClick={() => setMode("sentence")}
        />
        <BigModeCard 
          color="bg-kahoot-green" 
          icon={<BookText size={48} />} 
          title="Luyện đọc Topik 1" 
          desc="Đọc hiểu đoạn văn ngắn thú vị"
          onClick={() => setMode("reading")}
        />
        <BigModeCard 
          color="bg-kahoot-green" 
          icon={<Trophy size={48} />} 
          title="Làm bài Test" 
          desc="Kiểm tra 10 câu ngẫu nhiên"
          onClick={() => setMode("quiz")}
        />
      </div>

      <div className="bg-white p-10 rounded-[48px] shadow-2xl border-b-[16px] border-slate-200">
        <h3 className="text-3xl font-black text-kahoot-purple flex items-center gap-3 mb-8 uppercase tracking-tighter">
          <Settings2 className="text-kahoot-purple" size={36} strokeWidth={3} />
          Bạn muốn học chủ đề nào?
        </h3>
        <div className="flex flex-wrap gap-4">
          {categories.map((cat: string) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-5 rounded-3xl font-black text-xl transition-all border-4 ${
                activeCategory === cat
                  ? "bg-kahoot-purple text-white border-kahoot-purple shadow-2xl scale-110 z-10"
                  : "bg-slate-100 text-slate-500 border-transparent hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function BigModeCard({ color, icon, title, desc, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`${color} text-white p-8 rounded-[40px] text-left space-y-4 shadow-xl hover:scale-105 hover:-translate-y-2 active:scale-95 transition-all group relative overflow-hidden ring-4 ring-white/10`}
    >
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 group-hover:scale-150 transition-all duration-500">
        {icon}
      </div>
      <div className="w-20 h-20 bg-white/20 rounded-[24px] flex items-center justify-center shadow-inner">
        {icon}
      </div>
      <div>
        <h4 className="text-3xl font-black italic tracking-tight">{title}</h4>
        <p className="text-white/90 font-bold text-lg">{desc}</p>
      </div>
      <div className="flex items-center gap-2 pt-4 font-black uppercase tracking-widest text-xs opacity-70 group-hover:opacity-100">
        Khám phá ngay <ChevronRight size={16} strokeWidth={3} />
      </div>
    </button>
  );
}

function ListView({ words, activeCategory }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-8 py-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-black text-slate-800">Thư viện ({words.length})</h2>
        <span className="bg-kahoot-purple text-white px-6 py-2 rounded-full text-sm font-black shadow-lg">{activeCategory}</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {words.map((word: Word, idx: number) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.02 }}
            className="bg-white p-8 rounded-[32px] shadow-xl border-b-8 border-slate-100 group hover:border-kahoot-blue hover:-translate-y-1 transition-all flex items-center justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <p className="text-3xl font-black font-korean text-kahoot-dark group-hover:text-kahoot-blue transition-colors">
                  {word.ko}
                </p>
                <button 
                  onClick={(e) => { e.stopPropagation(); AudioService.speak(word.ko); }}
                  className="p-2 bg-slate-50 text-slate-300 hover:text-kahoot-blue hover:bg-kahoot-blue/10 rounded-full transition-all"
                >
                  <Volume2 size={20} />
                </button>
              </div>
              <p className="text-slate-500 font-bold text-lg">{word.vi}</p>
            </div>
            <div className="text-xs uppercase tracking-tighter font-black text-slate-200 group-hover:text-kahoot-blue/20 rotate-90 origin-right">
              {word.category}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function FlashcardView({ words, activeCategory }: any) {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentWord = words[index % words.length];

  const next = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 150);
  };

  const prev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setIndex((prev) => (prev === 0 ? words.length - 1 : prev - 1));
    }, 150);
  };

  useEffect(() => {
    setIndex(0);
  }, [activeCategory]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center gap-12 py-10"
    >
      <div className="text-center space-y-2">
        <h2 className="text-5xl font-black text-slate-800">Flashcards</h2>
        <p className="text-slate-400 font-bold italic text-lg uppercase tracking-widest">Nhấn để xem lời giải</p>
      </div>

      <div className="w-full max-w-md aspect-[4/5] perspective-1000 relative">
        <div 
          className={`w-full h-full card-flip-inner relative cursor-pointer ${isFlipped ? "is-flipped" : ""}`}
          onClick={() => {
            if (!isFlipped) AudioService.speak(currentWord.ko);
            setIsFlipped(!isFlipped);
          }}
        >
          {/* Front */}
          <div className="card-front absolute inset-0 w-full h-full bg-white rounded-[64px] shadow-2xl border-b-[16px] border-kahoot-purple flex flex-col items-center justify-center p-12 space-y-8 text-[#333]">
            <div className="bg-kahoot-purple/10 p-6 rounded-full">
              <Volume2 className="text-kahoot-purple" size={48} />
            </div>
            <p className="text-6xl md:text-8xl font-black font-korean text-center break-words w-full tracking-tight">{currentWord.ko}</p>
            <p className="text-slate-300 font-black tracking-[4px] text-xs uppercase">Tiếng Hàn</p>
          </div>

          {/* Back */}
          <div className="card-back absolute inset-0 w-full h-full bg-kahoot-purple rounded-[64px] shadow-2xl flex flex-col items-center justify-center p-12 space-y-8 text-white text-center border-4 border-white/20">
            <p className="text-4xl md:text-6xl font-black italic tracking-tight">{currentWord.vi}</p>
            <p className="text-white/40 font-black tracking-[4px] text-xs uppercase">Nghĩa là</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8 translate-y-4">
        <button onClick={prev} className="w-20 h-20 bg-white rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all text-kahoot-purple flex items-center justify-center group border border-slate-100">
          <ChevronLeft size={48} strokeWidth={4} className="group-hover:-translate-x-1 transition-transform" />
        </button>
        <div className="text-3xl font-black text-slate-800 bg-white px-10 py-4 rounded-full shadow-xl border border-slate-100">
          {index + 1} <span className="text-slate-300 mx-1">/</span> {words.length}
        </div>
        <button onClick={next} className="w-20 h-20 bg-white rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all text-kahoot-purple flex items-center justify-center group border border-slate-100">
          <ChevronRight size={48} strokeWidth={4} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <button 
        onClick={() => {
          const randomIndex = Math.floor(Math.random() * words.length);
          setIndex(randomIndex);
        }}
        className="mt-4 flex items-center gap-3 text-slate-400 font-black uppercase tracking-widest hover:text-kahoot-purple transition-all bg-white px-6 py-2 rounded-full border border-slate-100 shadow-sm"
      >
        <RotateCcw size={20} /> Xáo trộn bộ này
      </button>
    </motion.div>
  );
}

function QuizView({ words, onExit }: any) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);

  // Generate question
  const questionData = useMemo(() => {
    if (finished) return null;
    const currentWord = words[currentIdx];
    
    // Pick 3 random wrong answers
    const others = words.filter(w => w.ko !== currentWord.ko);
    const shuffledOthers = [...others].sort(() => 0.5 - Math.random());
    const distractors = shuffledOthers.slice(0, 3);
    
    const options = [...distractors, currentWord].sort(() => 0.5 - Math.random());
    const correctIdx = options.findIndex(o => o.ko === currentWord.ko);
    
    return {
      word: currentWord,
      options,
      correctIdx
    };
  }, [currentIdx, finished, words]);

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(idx);
    const correct = idx === questionData?.correctIdx;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(prev => prev + 1);
      AudioService.playCorrect();
    } else {
      AudioService.playWrong();
    }

    setTimeout(() => {
      setShowResult(true);
      if (correct) AudioService.playApplause();
    }, 100);
  };

  const nextQuestion = () => {
    if (currentIdx + 1 >= words.length || currentIdx >= 9) { // Limit to 10 questions for quick tests
      setFinished(true);
      return;
    }
    
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowResult(false);
    setCurrentIdx(prev => prev + 1);
  };

  if (finished) {
    return (
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center justify-center p-10 space-y-12 text-center"
      >
        <div className="relative">
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-48 h-48 bg-kahoot-yellow rounded-full flex items-center justify-center text-white shadow-2xl border-8 border-white"
          >
            <Trophy size={100} />
          </motion.div>
          <div className="absolute -top-4 -right-4 bg-red-500 text-white w-16 h-16 rounded-full flex items-center justify-center font-black text-2xl border-4 border-white shadow-lg">
            !
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-6xl font-black text-kahoot-purple">Kết thúc!</h2>
          <p className="text-4xl font-black text-kahoot-blue">Bạn đạt {score} / {Math.min(words.length, 10)} điểm</p>
          <p className="text-slate-400 font-bold italic">Một kết quả thật tuyệt vời 🎉</p>
        </div>

        <button 
          onClick={onExit}
          className="bg-kahoot-purple text-white px-12 py-5 rounded-3xl font-black text-2xl shadow-xl hover:scale-110 active:scale-95 transition-all"
        >
          Quay lại trang chủ
        </button>
      </motion.div>
    );
  }

  if (!questionData) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full flex flex-col gap-8 max-w-5xl mx-auto py-4"
    >
      {/* Header Info */}
      <div className="flex items-center justify-between w-full max-w-5xl mx-auto px-4 py-2">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-black tracking-tight flex items-center gap-2 text-kahoot-purple">
            K-FLASH <span className="text-kahoot-yellow drop-shadow-sm">VOCAB</span>
          </div>
          <div className="hidden md:block bg-kahoot-purple/10 text-kahoot-purple px-4 py-1 rounded-lg text-sm font-black uppercase">
            Chủ đề: {words[0]?.category || "Tổng hợp"}
          </div>
        </div>
        <div className="score-box bg-kahoot-purple text-white">
          SCORE: {score.toLocaleString()}
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6 max-w-5xl mx-auto w-full px-4 justify-center">
        {/* Question Card */}
        <div className="question-card">
          <div className="badge">Câu hỏi {currentIdx + 1} / {Math.min(words.length, 10)}</div>
          
          <motion.div 
            key={questionData.word.ko}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <h1 className="text-7xl md:text-[110px] font-black font-korean text-kahoot-purple leading-tight">
              {questionData.word.ko}
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 italic font-medium">
              (Hãy chọn nghĩa đúng của từ trên)
            </p>
            <button 
              onClick={() => AudioService.speak(questionData.word.ko)} 
              className="mt-2 p-3 bg-slate-100 rounded-full text-kahoot-purple hover:bg-slate-200 transition-colors"
            >
              <Volume2 size={24} />
            </button>
          </motion.div>

          {isCorrect !== null && (
            <motion.div 
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1.2, rotate: 0 }}
              className={`absolute -top-6 -right-6 w-20 h-20 rounded-full flex items-center justify-center text-white font-black text-3xl shadow-2xl z-20 ${
                isCorrect ? "bg-kahoot-green" : "bg-kahoot-red"
              }`}
            >
              {isCorrect ? "✓" : "✗"}
            </motion.div>
          )}
        </div>

        {/* Answers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {questionData.options.map((opt, i) => {
            const btnClasses = ["btn-a", "btn-b", "btn-c", "btn-d"];
            const shapes = ["▲", "◆", "●", "■"];
            const labels = ["A", "B", "C", "D"];
            const isUserSelected = selectedAnswer === i;
            const isCorrectAnswer = questionData.correctIdx === i;
            
            let highlightState = "";
            if (showResult) {
              if (isCorrectAnswer) {
                highlightState = "ring-4 ring-white shadow-[0_0_30px_rgba(255,255,255,0.6)] z-10 scale-105";
              } else {
                highlightState = "opacity-20 grayscale brightness-50";
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={showResult}
                className={`kahoot-btn ${btnClasses[i]} ${highlightState}`}
              >
                <span className="text-4xl mr-4 opacity-80">{shapes[i]}</span>
                <span className="flex-1 text-left">{labels[i]}. {opt.vi}</span>
                {showResult && isCorrectAnswer && (
                  <div className="absolute top-2 right-2 bg-white text-kahoot-green w-8 h-8 rounded-full flex items-center justify-center text-sm font-black shadow-lg">
                    ✓
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Progress Footer */}
      <div className="w-full flex flex-col items-center gap-2 py-6 bg-white/50 backdrop-blur-sm border-t border-slate-100">
        <div className="w-full max-w-md h-3 bg-slate-200 rounded-full overflow-hidden shadow-inner">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((currentIdx + 1) / Math.min(words.length, 10)) * 100}%` }}
            className="h-full bg-kahoot-blue"
          />
        </div>
        <span className="text-sm font-black uppercase tracking-widest text-slate-400">
          Tiến độ: {Math.round(((currentIdx + 1) / Math.min(words.length, 10)) * 100)}%
        </span>
      </div>

      {/* Feedback Overlay */}
      {showResult && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className={`fixed bottom-0 left-0 right-0 p-8 flex items-center justify-between z-50 ${
            isCorrect ? "bg-kahoot-green" : "bg-kahoot-red"
          }`}
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center font-black text-4xl">
              {isCorrect ? "🎉" : "💪"}
            </div>
            <div>
              <p className="text-3xl font-black">{isCorrect ? "TUYỆT VỜI!" : "CỐ GẮNG LÊN!"}</p>
              {!isCorrect && <p className="font-bold text-xl opacity-90">Đáp án đúng là: {questionData.word.vi}</p>}
            </div>
          </div>
          <button 
            onClick={nextQuestion}
            className="bg-white text-kahoot-dark px-12 py-5 rounded-2xl font-black text-2xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            Tiếp tục <ChevronRight size={28} strokeWidth={3} />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

function ReadingView({ passages, onExit }: { passages: ReadingPassage[], onExit: () => void }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  
  const current = passages[currentIdx];

  const handleSpeech = () => {
    AudioService.speak(current.ko);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto space-y-8 py-6"
    >
      <div className="flex items-center justify-between">
        <button onClick={onExit} className="bg-slate-200 p-3 rounded-full text-slate-600 hover:bg-slate-300 transition-all font-black flex items-center gap-2">
          <X size={24} /> THOÁT
        </button>
        <div className="score-box uppercase tracking-widest text-sm bg-kahoot-purple text-white">Topik 1 Reading</div>
      </div>

      <div className="bg-white rounded-[48px] shadow-2xl border-b-[16px] border-slate-200 p-8 md:p-12 space-y-8">
        <div className="flex items-center justify-between border-b pb-6 border-slate-100">
          <h2 className="text-3xl md:text-5xl font-black text-kahoot-purple tracking-tighter">{current.title}</h2>
          <button onClick={handleSpeech} className="p-4 bg-kahoot-purple text-white rounded-2xl hover:scale-110 active:scale-95 transition-all shadow-lg">
            <Volume2 size={32} />
          </button>
        </div>

        <div className="space-y-8">
          <p className="text-2xl md:text-3xl font-bold font-korean leading-relaxed text-[#333]">
            {current.ko.split('. ').map((s, i) => (
              <span key={i} className="hover:bg-kahoot-purple/5 transition-colors cursor-help inline-block mr-2">
                {s}{i < current.ko.split('. ').length - 1 ? '.' : ''}
              </span>
            ))}
          </p>

          <AnimatePresence>
            {showTranslation && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200"
              >
                <p className="text-xl md:text-2xl text-slate-500 italic font-medium">
                  {current.vi}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col md:flex-row gap-4 pt-4">
          <button 
            onClick={() => setShowTranslation(!showTranslation)}
            className="flex-1 bg-kahoot-blue text-white py-6 rounded-3xl font-black text-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
          >
            {showTranslation ? "ẨN DỊCH" : "XEM DỊCH NGHĨA"}
          </button>
          
          <div className="flex gap-4">
            <button 
              onClick={() => {
                setCurrentIdx(prev => (prev === 0 ? passages.length - 1 : prev - 1));
                setShowTranslation(false);
              }}
              className="p-6 bg-slate-100 text-slate-500 rounded-3xl hover:bg-slate-200 transition-all font-black text-xl"
            >
              <ChevronLeft size={32} strokeWidth={3} />
            </button>
            <button 
              onClick={() => {
                setCurrentIdx(prev => (prev + 1) % passages.length);
                setShowTranslation(false);
              }}
              className="p-6 bg-slate-100 text-slate-500 rounded-3xl hover:bg-slate-200 transition-all font-black text-xl"
            >
              <ChevronRight size={32} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SentenceView({ sentences, onExit }: { sentences: Sentence[], onExit: () => void }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userTokens, setUserTokens] = useState<string[]>([]);
  const [availableTokens, setAvailableTokens] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  const current = sentences[currentIdx];

  const initLevel = useCallback(() => {
    setUserTokens([]);
    setAvailableTokens([...current.tokens].sort(() => Math.random() - 0.5));
    setIsCorrect(null);
  }, [current]);

  useEffect(() => {
    initLevel();
  }, [current, initLevel]);

  const addToken = (token: string, index: number) => {
    if (isCorrect !== null) return;
    setUserTokens([...userTokens, token]);
    setAvailableTokens(availableTokens.filter((_, i) => i !== index));
    // AudioService.playCorrect(); // Only play sound when check is done
  };

  const removeToken = (token: string, index: number) => {
    if (isCorrect !== null) return;
    setAvailableTokens([...availableTokens, token]);
    setUserTokens(userTokens.filter((_, i) => i !== index));
  };

  const checkAnswer = () => {
    const userStr = userTokens.join("").replace(/\s/g, "");
    const correctStr = current.tokens.join("").replace(/\s/g, "").replace(/[.?!]/g, "");
    
    const isWin = userStr === correctStr;

    setIsCorrect(isWin);
    if (isWin) {
      AudioService.playApplause();
      setTimeout(() => {
        if (currentIdx + 1 < sentences.length) {
          setCurrentIdx(prev => prev + 1);
        } else {
          onExit();
        }
      }, 2000);
    } else {
      AudioService.playWrong();
      setTimeout(() => {
        initLevel();
      }, 1500);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto space-y-10 py-6"
    >
      <div className="flex items-center justify-between">
        <button onClick={onExit} className="bg-slate-200 p-3 rounded-full text-slate-600 hover:bg-slate-300 transition-all font-black flex items-center gap-2">
          <X size={24} /> THOÁT
        </button>
        <div className="score-box uppercase tracking-widest text-sm bg-kahoot-yellow text-white">Sentence Builder</div>
      </div>

      <div className="bg-white rounded-[48px] shadow-2xl border-b-[16px] border-slate-200 p-8 md:p-12 space-y-12">
        <div className="text-center space-y-4">
          <div className="badge inline-block">Ghép câu phù hợp với nghĩa sau:</div>
          <h2 className="text-3xl md:text-5xl font-black text-kahoot-purple italic">"{current.vi}"</h2>
        </div>

        {/* User Workspace */}
        <div className="min-h-[140px] bg-slate-50 rounded-[32px] p-6 border-4 border-dashed border-slate-200 flex flex-wrap gap-4 items-center justify-center relative overflow-hidden text-kahoot-purple">
          {userTokens.length === 0 && (
            <p className="text-slate-300 font-black text-xl md:text-3xl uppercase tracking-widest">Nhấn vào từ bên dưới</p>
          )}
          {userTokens.map((token, i) => (
            <motion.button
              key={i}
              layout
              onClick={() => removeToken(token, i)}
              className="bg-kahoot-blue text-white px-8 py-4 rounded-2xl font-black text-2xl shadow-xl hover:scale-105 active:scale-95 transition-all border-b-4 border-blue-800"
            >
              {token}
            </motion.button>
          ))}
          
          {isCorrect === true && (
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-kahoot-green/90 flex items-center justify-center text-white text-6xl font-black z-30"
            >
              CHÍNH XÁC! 🎉
            </motion.div>
          )}
          {isCorrect === false && (
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-kahoot-red/90 flex items-center justify-center text-white text-6xl font-black z-30"
            >
              SAI RỒI! 😅
            </motion.div>
          )}
        </div>

        {/* Token Pool */}
        <div className="flex flex-wrap gap-3 justify-center">
          {availableTokens.map((token, i) => (
            <motion.button
              key={i}
              layout
              onClick={() => addToken(token, i)}
              className="bg-white text-slate-800 px-6 py-4 rounded-2xl font-black text-2xl shadow-lg border-2 border-slate-100 hover:border-kahoot-purple hover:text-kahoot-purple transition-all"
            >
              {token}
            </motion.button>
          ))}
        </div>

        <div className="flex gap-4">
          <button 
            onClick={initLevel}
            className="flex-1 bg-slate-100 text-slate-500 py-6 rounded-3xl font-black text-2xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw /> LÀM LẠI
          </button>
          <button 
            onClick={checkAnswer}
            disabled={userTokens.length === 0 || isCorrect !== null}
            className="flex-[2] bg-kahoot-green text-white py-6 rounded-3xl font-black text-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
          >
            KIỂM TRA ĐÁP ÁN
          </button>
        </div>
      </div>
    </motion.div>
  );
}

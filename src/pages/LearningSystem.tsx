import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { topicsData, TopicData, QuizQuestion } from '../data/courses';
import { ArrowLeft, BookOpen, CheckCircle, ChevronRight, HelpCircle, Trophy, BookMarked, RefreshCw, Bookmark } from 'lucide-react';

export default function LearningSystem() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  
  // If no topic ID is provided, select the first one
  const currentTopic = topicsData.find(t => t.id === topicId) || topicsData[0];
  
  const [activeTab, setActiveTab] = useState<'theory' | 'quiz' | 'sources'>('theory');
  const [completedTheory, setCompletedTheory] = useState<boolean>(false);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab, topicId]);

  if (!currentTopic) {
    return <div className="text-white light:text-slate-900 p-10">თემა ვერ მოიძებნა.</div>;
  }

  return (
    <div className="bg-[#05070A] light:bg-[#f8fafc] min-h-screen text-slate-100 light:text-slate-800 font-sans selection:bg-blue-500/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#05070A] light:bg-[#f8fafc]/80 backdrop-blur-lg border-b border-white/5 light:border-black/5 h-16 flex items-center px-4 sm:px-6">
        <button 
          onClick={() => navigate('/')} 
          className="mr-6 p-2 rounded-full hover:bg-white/10 light:hover:bg-black/10 transition-colors text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold truncate pr-4">{currentTopic.title}</h1>
        </div>
        
        {/* Navigation Tabs */}
        <div className="hidden sm:flex bg-white/5 light:bg-black/5 rounded-full p-1 space-x-1">
          <TabButton 
            active={activeTab === 'theory'} 
            onClick={() => setActiveTab('theory')}
            icon={<BookOpen size={16} />}
            label="თეორია"
          />
          <TabButton 
            active={activeTab === 'quiz'} 
            onClick={() => setActiveTab('quiz')}
            icon={<HelpCircle size={16} />}
            label="ქვიზი"
            disabled={!completedTheory && activeTab !== 'quiz'}
          />
          <TabButton 
            active={activeTab === 'sources'} 
            onClick={() => setActiveTab('sources')}
            icon={<Bookmark size={16} />}
            label="წყაროები"
          />
        </div>
      </header>

      {/* Mobile Tabs */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0B1021] border-t border-white/10 light:border-black/10 p-2 flex justify-around">
        <MobileTab active={activeTab === 'theory'} onClick={() => setActiveTab('theory')} icon={<BookOpen size={20} />} label="თეორია" />
        <MobileTab active={activeTab === 'quiz'} onClick={() => setActiveTab('quiz')} icon={<HelpCircle size={20} />} label="ქვიზი" />
        <MobileTab active={activeTab === 'sources'} onClick={() => setActiveTab('sources')} icon={<Bookmark size={20} />} label="წყაროები" />
      </div>

      {/* Main Content */}
      <main className="pt-24 pb-24 sm:pb-12 max-w-3xl mx-auto px-4 sm:px-6 min-h-screen flex flex-col">
        {activeTab === 'theory' && <TheoryView topic={currentTopic} onComplete={() => { setCompletedTheory(true); setActiveTab('quiz'); }} />}
        {activeTab === 'quiz' && <QuizView topic={currentTopic} onComplete={() => setActiveTab('sources')} />}
        {activeTab === 'sources' && <SourcesView topic={currentTopic} />}
      </main>
    </div>
  );
}

// ------ Tab Buttons ------

function TabButton({ active, onClick, icon, label, disabled = false }: any) {
  return (
    <button 
      onClick={disabled ? undefined : onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
        active 
          ? 'bg-blue-600 text-white light:text-slate-900 shadow-lg' 
          : disabled 
            ? 'text-slate-600 cursor-not-allowed'
            : 'text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 hover:bg-white/5 light:hover:bg-black/5'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function MobileTab({ active, onClick, icon, label }: any) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center p-2 rounded-xl flex-1 ${active ? 'text-blue-400' : 'text-slate-500 hover:text-slate-300 light:hover:text-slate-700'}`}>
      {icon}
      <span className="text-[10px] mt-1 font-bold">{label}</span>
    </button>
  );
}

// ------ Theory View ------

function TheoryView({ topic, onComplete }: { topic: TopicData, onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = Math.min(Math.max((scrollY / docHeight) * 100, 0), 100);
      setProgress(scrolled || 0); // fallback if no scroll (e.g., short content)
    };
    
    // Check if content is small enough to not scroll
    if (document.documentElement.scrollHeight <= window.innerHeight + 100) {
      setProgress(100);
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [topic]);

  const progressStr = Math.round(progress);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">{topic.title}</h2>
        <p className="text-slate-400 light:text-slate-600 text-lg leading-relaxed">{topic.description}</p>
      </div>

      {/* Progress Bar */}
      <div className="sticky top-16 bg-[#05070A] light:bg-[#f8fafc] py-4 z-40 mb-8 border-b border-white/5 light:border-black/5">
        <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
          <span>გაკვეთილის პროგრესი</span>
          <span className={progress >= 95 ? 'text-blue-400' : ''}>{progressStr}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 light:bg-black/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-12 pb-12">
        {topic.theory.map((section, idx) => (
          <div key={section.id} className="prose prose-invert max-w-none">
            {section.heading && (
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm">
                  {idx + 1}
                </span>
                {section.heading}
              </h3>
            )}
            
            <div className="text-slate-300 light:text-slate-700 leading-relaxed text-lg">
              {section.content}
            </div>

            {section.formulas && section.formulas.length > 0 && (
              <div className="my-8 space-y-4">
                {section.formulas.map((f: any, i: number) => (
                  <div key={i} className="p-5 bg-gradient-to-r from-[#0B1021] to-[#15181E] border border-slate-800 rounded-2xl flex flex-col md:flex-row items-center gap-4 text-center md:text-left shadow-lg overflow-hidden relative">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
                    <div className="flex-1 overflow-x-auto">
                      <span className="text-2xl md:text-3xl font-mono text-blue-300 tracking-wide font-bold whitespace-nowrap">
                        {f.math}
                      </span>
                    </div>
                    {f.desc && (
                      <div className="md:border-l border-slate-700 md:pl-6 text-slate-400 font-medium text-sm md:text-base">
                         {f.desc}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            
            {section.imageUrl && (
              <div className="my-8 rounded-2xl overflow-hidden border border-white/10 light:border-black/10 bg-white/5 light:bg-black/5 flex justify-center">
                <img src={section.imageUrl} alt={section.heading} className="max-w-full h-auto max-h-96 object-contain" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Completion Action */}
      <div className="pt-8 border-t border-white/10 light:border-black/10 flex flex-col items-center">
        <button 
          onClick={onComplete}
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl font-bold text-white light:text-slate-900 shadow-lg hover:scale-105 transition-transform flex items-center gap-2 group"
        >
          <span>ქვიზის დაწყება</span>
          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
        <p className="text-slate-500 mt-4 text-sm font-medium">შეამოწმეთ თქვენი ცოდნა მიღებული მასალის საფუძველზე</p>
      </div>
    </div>
  );
}

// ------ Quiz View ------

function QuizView({ topic, onComplete }: { topic: TopicData, onComplete: () => void }) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions = topic.quiz;
  const q = questions[currentQuestionIdx];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === q.correctOptionIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(i => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center justify-center flex-1 animate-in zoom-in-95 duration-500">
        <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white light:text-slate-900 mb-6 shadow-xl shadow-orange-500/20">
          <Trophy size={48} />
        </div>
        <h2 className="text-4xl font-extrabold mb-2 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">
          ქვიზი დასრულებულია!
        </h2>
        <p className="text-xl text-slate-300 light:text-slate-700 mb-8">
          შენი შედეგი: <span className="font-bold text-white light:text-slate-900">{score}</span> სწორი პასუხი {questions.length}-დან ({percentage}%)
        </p>

        <div className="flex gap-4">
          <button 
            onClick={resetQuiz}
            className="px-6 py-3 bg-white/5 light:bg-black/5 border border-white/10 light:border-black/10 rounded-xl hover:bg-white/10 light:hover:bg-black/10 font-bold transition-all flex items-center gap-2"
          >
            <RefreshCw size={18} /> თავიდან დაწყება
          </button>
          <button 
            onClick={onComplete}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20"
          >
            მასალები და წყაროები <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  const isCorrect = selectedOption === q.correctOptionIndex;

  return (
    <div className="animate-in fade-in duration-500 flex flex-col flex-1">
      {/* Quiz Progress */}
      <div className="mb-10 text-center">
        <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">
          კითხვა {currentQuestionIdx + 1} / {questions.length}
        </div>
        <div className="flex gap-2 justify-center mb-8">
          {questions.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentQuestionIdx ? 'w-8 bg-blue-500' :
                idx < currentQuestionIdx ? 'w-4 bg-white/20 light:bg-black/10' : 'w-4 bg-white/5 light:bg-black/5'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-[#15181E] light:bg-slate-100 border border-white/10 light:border-black/10 rounded-3xl p-6 sm:p-10 mb-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px]" />
        
        <h3 className="text-2xl sm:text-3xl font-bold leading-tight mb-8 relative z-10">
          {q.question}
        </h3>

        <div className="space-y-4 relative z-10">
          {q.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isThisCorrect = isAnswered && idx === q.correctOptionIndex;
            const isThisWrong = isAnswered && isSelected && !isCorrect;

            let btnClass = "border-white/10 light:border-black/10 bg-white/5 light:bg-black/5 hover:bg-white/10 light:hover:bg-black/10 text-slate-300 light:text-slate-700";
            if (isThisCorrect) {
              btnClass = "border-green-500 bg-green-500/20 text-green-100 ring-2 ring-green-500/50";
            } else if (isThisWrong) {
              btnClass = "border-red-500 bg-red-500/20 text-red-100";
            } else if (isSelected) {
              btnClass = "border-blue-500 bg-blue-500/20 text-blue-100";
            } else if (isAnswered) {
              btnClass = "border-white/5 light:border-black/5 bg-transparent opacity-50";
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={isAnswered}
                className={`w-full p-4 rounded-2xl border text-left font-medium transition-all duration-200 ${btnClass} flex items-center justify-between group`}
              >
                <span>{opt}</span>
                {isThisCorrect && <CheckCircle className="text-green-400 animate-in zoom-in" size={20} />}
              </button>
            );
          })}
        </div>
        
        {/* Feedback Area */}
        {isAnswered && (
          <div className={`mt-8 p-5 rounded-2xl animate-in slide-in-from-top-4 ${isCorrect ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
            <h4 className={`font-bold mb-2 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
              {isCorrect ? 'სწორია!' : 'არასწორია.'}
            </h4>
            <p className="text-slate-300 light:text-slate-700">{q.explanation}</p>
          </div>
        )}
      </div>

      <div className="flex justify-end mt-auto pb-8">
        {isAnswered && (
          <button 
            onClick={handleNext}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2 animate-in fade-in"
          >
            {currentQuestionIdx < questions.length - 1 ? 'შემდეგი კითხვა' : 'შედეგების ნახვა'} 
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}

// ------ Sources View ------

function SourcesView({ topic }: { topic: TopicData }) {
  if (!topic.sources || topic.sources.length === 0) {
    return (
      <div className="text-center py-20 text-slate-500">
        დამატებითი წყაროები არ არის ხელმისაწვდომი.
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <BookMarked size={32} />
        </div>
        <h2 className="text-3xl font-bold mb-4">დამატებითი მასალები</h2>
        <p className="text-slate-400 light:text-slate-600 max-w-lg mx-auto">
          გაიღრმავეთ ცოდნა შემოთავაზებული წიგნებით, სტატიებითა და ვიდეოებით.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {topic.sources.map((source, idx) => (
          <a
            key={idx}
            href={source.url || '#'}
            target={source.url ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="block p-6 rounded-3xl bg-[#15181E] light:bg-slate-100 border border-white/5 light:border-black/5 hover:border-white/20 light:hover:border-black/20 hover:bg-[#1a1d24] transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/5 light:bg-black/5 rounded-xl flex items-center justify-center text-slate-300 light:text-slate-700 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-colors">
                {source.type === 'book' && <BookOpen size={24} />}
                {source.type === 'video' && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>}
                {source.type === 'website' && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>}
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1 group-hover:text-blue-300 transition-colors">{source.title}</h4>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{source.type}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

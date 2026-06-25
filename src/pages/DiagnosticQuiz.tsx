import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ChevronRight, RefreshCw, Trophy, Target, Award, BrainCircuit, Activity } from 'lucide-react';
import Mascot from '../components/Mascot';

interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
}

const quizQuestions: QuizQuestion[] = [
  // Mechanics
  {
    id: "m1",
    category: "მექანიკა",
    question: "თუ სხეულზე მოქმედი ძალების ტოლქმედი ნულის ტოლია, როგორ იმოძრავებს სხეული?",
    options: ["გაჩერდება მაშინვე", "იმოძრავებს თანაბარი აჩქარებით", "შეინარჩუნებს უძრაობას ან წრფივ თანაბარ მოძრაობას", "დაიწყებს რხევას"],
    correctOptionIndex: 2
  },
  {
    id: "m2",
    category: "მექანიკა",
    question: "რისი ტოლია თავისუფალი ვარდნის აჩქარება დედამიწის ზედაპირზე (მიახლოებით)?",
    options: ["9.8 მ/წმ²", "10.5 მ/წმ²", "8.9 მ/წმ²", "3.14 მ/წმ²"],
    correctOptionIndex: 0
  },
  {
    id: "m3",
    category: "მექანიკა",
    question: "რას უდრის სხეულის კინეტიკური ენერგია?",
    options: ["mgh", "mv²/2", "ma", "Fv"],
    correctOptionIndex: 1
  },
  // Thermodynamics
  {
    id: "t1",
    category: "თერმოდინამიკა",
    question: "რა არის აბსოლუტური ნული (ცელსიუსის სკალით)?",
    options: ["0 °C", "-100 °C", "-273.15 °C", "-1000 °C"],
    correctOptionIndex: 2
  },
  {
    id: "t2",
    category: "თერმოდინამიკა",
    question: "თერმოდინამიკის პირველი კანონი წარმოადგენს:",
    options: ["ენერგიის მუდმივობისა და გარდაქმნის კანონს", "გრავიტაციის კანონს", "ინერციის კანონს", "ოპტიკის ძირითად თეორემას"],
    correctOptionIndex: 0
  },
  {
    id: "t3",
    category: "თერმოდინამიკა",
    question: "რა პროცესს ეწოდება იზოთერმული?",
    options: ["როცა წნევა მუდმივია", "როცა ტემპერატურა მუდმივია", "როცა მოცულობა მუდმივია", "როცა სითბოს ცვლა არ ხდება"],
    correctOptionIndex: 1
  },
  // Electromagnetism
  {
    id: "e1",
    category: "ელექტრომაგნეტიზმი",
    question: "როგორ იმოქმედებენ ერთმანეთზე ერთნაირნიშნიანი (დადებითი-დადებითი) ელექტრული მუხტები?",
    options: ["განიზიდავენ", "მიიზიდავენ", "არ იმოქმედებენ", "დამოკიდებულია გარემოზე"],
    correctOptionIndex: 0
  },
  {
    id: "e2",
    category: "ელექტრომაგნეტიზმი",
    question: "ომის კანონის თანახმად, დენის ძალა წრედის უბანზე უდრის:",
    options: ["R / U", "U / R", "U * R", "P / U"],
    correctOptionIndex: 1
  },
  {
    id: "e3",
    category: "ელექტრომაგნეტიზმი",
    question: "რომელი სიდიდე იზომება ამპერებში (A)?",
    options: ["ძაბვა", "წინაღობა", "დენის ძალა", "ელექტრული ტევადობა"],
    correctOptionIndex: 2
  },
  {
    id: "e4",
    category: "ელექტრომაგნეტიზმი",
    question: "მაგნიტური ველის ძირითადი მახასიათებელია:",
    options: ["ელექტრული მუხტი", "მაგნიტური ინდუქციის ვექტორი", "პოტენციალთა სხვაობა", "დიელექტრიკული შეღწევადობა"],
    correctOptionIndex: 1
  },
  // Optics & Waves
  {
    id: "o1",
    category: "ოპტიკა",
    question: "რას უდრის სინათლის სიჩქარე ვაკუუმში?",
    options: ["300,000 კმ/წმ", "150,000 კმ/წმ", "3,000 კმ/სთ", "340 მ/წმ"],
    correctOptionIndex: 0
  },
  {
    id: "o2",
    category: "ოპტიკა",
    question: "სინათლის ინტენსივობის გადახრას დაბრკოლების გვერდის ავლისას ეწოდება:",
    options: ["დისპერსია", "ინტერფერენცია", "დიფრაქცია", "პოლარიზაცია"],
    correctOptionIndex: 2
  },
  {
    id: "o3",
    category: "ოპტიკა",
    question: "თავისუფალ სივრცეში ბგერა ვრცელდება როგორც:",
    options: ["განივი ტალღა", "გრძივი ტალღა", "ელექტრომაგნიტური ტალღა", "ბგერა ვაკუუმში არ ვრცელდება"],
    correctOptionIndex: 3
  },
  // Quantum Physics
  {
    id: "q1",
    category: "კვანტური ფიზიკა",
    question: "რა ჰქვია სინათლის უმცირეს პორციას (ნაწილაკს)?",
    options: ["ელექტრონი", "პროტონი", "ფოტონი", "ნეიტრონი"],
    correctOptionIndex: 2
  },
  {
    id: "q2",
    category: "კვანტური ფიზიკა",
    question: "რომელი პრინციპი ამბობს, რომ შეუძლებელია ნაწილაკის (მაგ. ელექტრონის) კოორდინატისა და იმპულსის ერთდროულად ზუსტად გაზომვა?",
    options: ["პაულის პრინციპი", "ფარდობითობის პრინციპი", "ჰაიზენბერგის განუზღვრელობის პრინციპი", "შრედინგერის თეორემა"],
    correctOptionIndex: 2
  }
];

export default function DiagnosticQuiz() {
  const navigate = useNavigate();
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [finished]);

  const q = quizQuestions[currentIdx];

  const handleSelect = (optionIdx: number) => {
    const newAnswers = { ...answers, [q.id]: optionIdx };
    setAnswers(newAnswers);
    
    // Auto advance after short delay
    setTimeout(() => {
      if (currentIdx < quizQuestions.length - 1) {
        setCurrentIdx(currentIdx + 1);
      } else {
        setFinished(true);
      }
    }, 400);
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  };

  if (finished) {
    // Calculate results
    let totalCorrect = 0;
    const categoryStats: Record<string, { correct: number; total: number }> = {};
    
    quizQuestions.forEach(question => {
      if (!categoryStats[question.category]) {
        categoryStats[question.category] = { correct: 0, total: 0 };
      }
      categoryStats[question.category].total += 1;
      
      if (answers[question.id] === question.correctOptionIndex) {
        totalCorrect += 1;
        categoryStats[question.category].correct += 1;
      }
    });

    const percent = Math.round((totalCorrect / quizQuestions.length) * 100);

    return (
      <div className="bg-[#05070A] light:bg-[#f8fafc] min-h-screen text-slate-100 light:text-slate-800 font-sans p-6 sm:p-12 relative flex flex-col items-center justify-center overflow-x-hidden">
        {/* Background Effects */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-2xl w-full z-10 animate-in zoom-in-95 duration-500">
          <button 
            onClick={() => navigate('/')} 
            className="mb-8 p-2 rounded-full hover:bg-white/10 light:hover:bg-black/10 transition-colors text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 inline-flex items-center gap-2"
          >
            <ArrowLeft size={20} /> მთავარ გვერდზე დაბრუნება
          </button>
          
          <div className="bg-[#0f1422] light:bg-white border border-white/10 light:border-black/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/10 to-transparent pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row items-center gap-8 mb-10">
              <div className="shrink-0 relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full" />
                <Mascot size={120} />
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-3xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                  დიაგნოსტიკა დასრულებულია
                </h2>
                <p className="text-lg text-slate-300 light:text-slate-700">
                  შენი საერთო ქულა: <strong className="text-white light:text-slate-900 text-2xl">{totalCorrect}</strong> / {quizQuestions.length} ({percent}%)
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 border-b border-white/10 light:border-black/10 pb-4">
                <Activity className="text-blue-400" /> შედეგები კატეგორიების მიხედვით
              </h3>
              
              <div className="space-y-6">
                {Object.entries(categoryStats).map(([category, stats]) => {
                  const catPercent = Math.round((stats.correct / stats.total) * 100);
                  let colorClass = "bg-green-500";
                  let message = "შესანიშნავია!";
                  if (catPercent < 50) {
                    colorClass = "bg-red-500";
                    message = "გესაჭიროებათ მეტი პრაქტიკა.";
                  } else if (catPercent < 80) {
                    colorClass = "bg-yellow-500";
                    message = "კარგია, მაგრამ გაუმჯობესება შეიძლება.";
                  }

                  return (
                    <div key={category} className="bg-white/5 light:bg-black/5 p-4 rounded-xl border border-white/5 light:border-black/5">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-lg">{category}</span>
                        <span className="font-mono">{stats.correct}/{stats.total}</span>
                      </div>
                      <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden mb-2">
                        <div className={`h-full ${colorClass} transition-all duration-1000`} style={{ width: `${catPercent}%` }} />
                      </div>
                      <p className="text-slate-400 light:text-slate-600 text-sm">{message}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-white/10 light:border-black/10">
              <button 
                onClick={resetQuiz}
                className="flex-1 py-4 border border-white/10 light:border-black/10 rounded-xl hover:bg-white/5 light:hover:bg-black/5 font-bold transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw size={18} /> თავიდან ცდა
              </button>
              <button 
                onClick={() => navigate('/learn')}
                className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20 hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                სწავლის დაწყება <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#05070A] light:bg-[#f8fafc] min-h-screen text-slate-100 light:text-slate-800 font-sans p-6 sm:p-12 relative flex flex-col items-center">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <header className="w-full max-w-3xl flex justify-between items-center mb-12 z-10 relative">
        <button 
          onClick={() => navigate('/')} 
          className="p-2 rounded-full hover:bg-white/10 light:hover:bg-black/10 transition-colors text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-center gap-2 font-bold text-lg text-blue-400">
          <Target size={24} />
          <span>დიაგნოსტირება</span>
        </div>
        <div className="w-10"></div> {/* Spacer for balance */}
      </header>

      <main className="w-full max-w-3xl flex-1 flex flex-col z-10 relative animate-in fade-in slide-in-from-bottom-8 duration-500">
        
        <div className="mb-8 text-center sm:text-left">
          <div className="flex justify-between items-end mb-4">
            <span className="text-slate-400 light:text-slate-600 font-bold uppercase tracking-widest text-sm">კატეგორია: {q.category}</span>
            <span className="text-blue-400 font-bold font-mono text-lg">{currentIdx + 1} / {quizQuestions.length}</span>
          </div>
          <div className="w-full h-2 bg-white/10 light:bg-black/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300" 
              style={{ width: `${((currentIdx) / quizQuestions.length) * 100}%` }} 
            />
          </div>
        </div>

        <div className="bg-[#0f1422] light:bg-white border border-white/10 light:border-black/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex-1 flex flex-col justify-center">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <BrainCircuit size={120} />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-10 relative z-10 text-white light:text-slate-900">
            {q.question}
          </h2>

          <div className="space-y-4 relative z-10">
            {q.options.map((opt, idx) => {
              const isSelected = answers[q.id] === idx;
              
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={`w-full p-5 rounded-2xl border text-left font-medium transition-all duration-200 flex items-center justify-between group
                    ${isSelected 
                      ? 'border-blue-500 bg-blue-500/20 text-blue-100 ring-2 ring-blue-500/50' 
                      : 'border-white/10 light:border-black/10 bg-white/5 light:bg-black/5 hover:bg-white/10 light:hover:bg-black/10 hover:border-white/20 light:hover:border-black/20 text-slate-300 light:text-slate-700'
                    }
                  `}
                >
                  <span className="text-lg">{opt}</span>
                  {isSelected && <CheckCircle className="text-blue-400 animate-in zoom-in" size={20} />}
                </button>
              );
            })}
          </div>
        </div>

      </main>
    </div>
  );
}

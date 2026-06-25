import { motion } from 'motion/react';
import { Atom, Zap, Rocket, Star, ArrowRight, Activity, BookOpen, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const courses = [
  {
    id: "class-7",
    title: "მე-7 კლასი - ფიზიკის საფუძვლები",
    description: "ნივთიერების აგებულება, მექანიკური მოძრაობა, ძალა და წნევა.",
    icon: Rocket,
    difficulty: "დამწყები",
    enrolled: "8k",
    color: "from-blue-500 to-cyan-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    iconColor: "text-blue-400",
    link: "/learn/class-7"
  },
  {
    id: "class-8",
    title: "მე-8 კლასი - ენერგია და სითბო",
    description: "მექანიკური მუშაობა, მარტივი მექანიზმები და სითბური მოვლენები.",
    icon: Activity,
    difficulty: "დამწყები",
    enrolled: "6.5k",
    color: "from-emerald-400 to-green-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    iconColor: "text-emerald-400",
    link: "/learn/class-8"
  },
  {
    id: "class-9",
    title: "მე-9 კლასი - კინემატიკა",
    description: "არათანაბარი მოძრაობა, ნიუტონის კანონები, მსოფლიო მიზიდულობა.",
    icon: Layers,
    difficulty: "საშუალო",
    enrolled: "5k",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    iconColor: "text-amber-400",
    link: "/learn/class-9"
  },
  {
    id: "class-10",
    title: "მე-10 კლასი - თერმოდინამიკა",
    description: "მკთ-ის საფუძვლები, ელექტროსტატიკა და მუდმივი დენი.",
    icon: Zap,
    difficulty: "საშუალო",
    enrolled: "4.2k",
    color: "from-purple-500 to-pink-500",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    iconColor: "text-purple-400",
    link: "/learn/class-10"
  },
  {
    id: "class-11",
    title: "მე-11 კლასი - მაგნიტიზმი",
    description: "მაგნიტური ველი, ელექტრომაგნიტური რხევები და ტალღები.",
    icon: BookOpen,
    difficulty: "მოწინავე",
    enrolled: "3.8k",
    color: "from-indigo-400 to-blue-500",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    iconColor: "text-indigo-400",
    link: "/learn/class-11"
  },
  {
    id: "class-12",
    title: "მე-12 კლასი - კვანტური ფიზიკა",
    description: "გეომეტრიული ოპტიკა, ფარდობითობის თეორია და ატომბირთვი.",
    icon: Atom,
    difficulty: "მოწინავე",
    enrolled: "3k",
    color: "from-red-400 to-rose-500",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    iconColor: "text-red-400",
    link: "/learn/class-12"
  }
];

export default function Courses() {
  const navigate = useNavigate();

  return (
    <section className="py-24 relative" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white light:text-slate-900 mb-4">ფიზიკის სასწავლო პროგრამა კლასების მიხედვით</h2>
            <p className="text-slate-400 light:text-slate-600 text-lg">შეისწავლე თითოეული კოდის ძირითადი კონცეფციები ვიზუალური და ინტერაქტიული გაკვეთილებით.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, idx) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative group bg-[#15181E] light:bg-slate-100 border border-white/5 light:border-black/5 rounded-3xl p-8 hover:border-white/10 light:hover:border-black/10 transition-all duration-300 overflow-hidden flex flex-col`}
              >
                {/* Glow Effect */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${course.color} blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity`} />
                
                <div className="relative z-10 flex-1 flex flex-col">
                  <div className={`w-14 h-14 rounded-2xl ${course.bg} ${course.border} border flex items-center justify-center mb-6`}>
                    <Icon className={course.iconColor} size={28} />
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                      course.difficulty === 'დამწყები' ? 'bg-green-500/20 text-green-400' :
                      course.difficulty === 'საშუალო' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {course.difficulty}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400 light:text-slate-600 text-sm font-medium">
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                      4.9 ({course.enrolled})
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white light:text-slate-900 mb-3">{course.title}</h3>
                  <p className="text-slate-400 light:text-slate-600 mb-8 leading-relaxed flex-1">
                    {course.description}
                  </p>

                  <button 
                    onClick={() => navigate(course.link)}
                    className="w-full mt-auto py-3 rounded-xl bg-white/5 light:bg-black/5 hover:bg-white/10 light:hover:bg-black/10 border border-white/10 light:border-black/10 text-white light:text-slate-900 font-semibold transition-colors flex items-center justify-center gap-2 group/btn">
                    კურსის დაწყება
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

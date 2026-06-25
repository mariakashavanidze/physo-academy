import { motion } from 'motion/react';
import { Compass, Network, Orbit, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const paths = [
  {
    level: "დამწყები",
    title: "საბაზო ფიზიკა (მე-7, მე-8)",
    description: "დაიწყეთ აქედან. შიესწავლეთ მექანიკური, ენერგიისა და სითბური მოვლენების ინტუიციური საფუძვლები.",
    icon: Compass,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    link: "/learn/class-7"
  },
  {
    level: "საშუალო",
    title: "კლასიკური მექანიკა და დენი (მე-9, მე-10)",
    description: "გაიღრმავეთ ცოდნა. გაეცანით ნიუტონის კანონებს, თერმოდინამიკასა და ელექტროობას.",
    icon: Network,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    featured: true,
    link: "/learn/class-9"
  },
  {
    level: "მოწინავე",
    title: "კვანტური და მაგნიტური მოვლენები (მე-11, მე-12)",
    description: "შეისწავლეთ მიკროსამყარო და მაღალი სიჩქარეები. ფარდობითობა და კვანტური მექანიკა.",
    icon: Orbit,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    link: "/learn/class-12"
  }
];

export default function Paths() {
  const navigate = useNavigate();
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white light:text-slate-900 mb-6">სასწავლო გზები</h2>
          <p className="text-slate-400 light:text-slate-600 text-lg">
            აირჩიეთ თქვენზე მორგებული გზა. ჩვენი პროგრამა არის დაყოფილი საფეხურების მიხედვით.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[40%] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-white/0 via-white/10 to-white/0 -z-10" />

          {paths.map((path, idx) => {
            const Icon = path.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative p-8 rounded-3xl backdrop-blur-sm border ${
                  path.featured 
                    ? 'bg-white/5 light:bg-black/5 border-white/10 light:border-black/10' 
                    : 'bg-[#15181E] light:bg-slate-100 border-white/5 light:border-black/5 hover:bg-white/5 light:hover:bg-black/5'
                } transition-all duration-300 flex flex-col h-full`}
              >
                {path.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white light:text-slate-900 text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                    ყველაზე პოპულარული
                  </div>
                )}
                
                <div className={`w-16 h-16 mx-auto rounded-2xl ${path.bg} ${path.border} border flex items-center justify-center mb-6`}>
                  <Icon className={path.color} size={32} />
                </div>
                
                <div className="text-center mb-6">
                  <div className={`text-sm font-bold uppercase tracking-widest ${path.color} mb-2`}>
                    {path.level}
                  </div>
                  <h3 className="text-xl font-bold text-white light:text-slate-900 leading-tight">
                    {path.title}
                  </h3>
                </div>
                
                <p className="text-slate-400 light:text-slate-600 text-center text-sm leading-relaxed mb-8 flex-1">
                  {path.description}
                </p>

                <button 
                  onClick={() => navigate(path.link)}
                  className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  path.featured 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 text-white light:text-slate-900 shadow-lg' 
                    : 'bg-white/5 light:bg-black/5 hover:bg-white/10 light:hover:bg-black/10 border border-white/10 light:border-black/10 text-white light:text-slate-900'
                }`}>
                  დაწყება <ArrowRight size={18} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

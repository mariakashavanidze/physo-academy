import { motion } from 'motion/react';
import { Sparkles, Brain, TestTube, Trophy } from 'lucide-react';
import Mascot from './Mascot';

const features = [
  {
    icon: Sparkles,
    title: "ინტერაქტიული ვიზუალიზაცია",
    description: "ნუ წაიკითხავთ მხოლოდ ფიზიკის შესახებ. თავად გამოსცადეთ იგი რეალურ დროში ინტერაქტიული ექსპერიმენტებით."
  },
  {
    icon: Brain,
    title: "გააზრებული სწავლება",
    description: "ჩვენ გატარებთ ნაბიჯ-ნაბიჯ. თქვენ წინ წახვალთ მხოლოდ მაშინ, როცა სრულად გაიაზრებთ თემას."
  },
  {
    icon: TestTube,
    title: "პრაქტიკული გამოყენება",
    description: "გამოიყენეთ ნასწავლი რეალურ ცხოვრებაში, ორბიტალური მექანიკიდან წრედების დიზაინამდე."
  },
  {
    icon: Trophy,
    title: "ქვიზები და სერტიფიკატები",
    description: "შეამოწმეთ ცოდნა საინტერესო ამოცანებით და მიიღეთ სერტიფიკატები."
  }
];

export default function Features() {
  return (
    <section className="py-24 border-y border-white/5 light:border-black/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="flex-1 space-y-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white light:text-slate-900 mb-6">რატომ Physo?</h2>
              <p className="text-slate-400 light:text-slate-600 text-lg max-w-xl leading-relaxed">
                ჩვენ გვჯერა, რომ ფიზიკა არ არის ფორმულების დაზეპირება. ეს არის საგნების არსის აღქმა და ლოგიკური აზროვნების განვითარება.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white light:text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-slate-400 light:text-slate-600 leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="relative bg-[#15181E] light:bg-slate-100 border border-white/5 light:border-black/5 rounded-3xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px]" />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <Mascot size={160} />
                <div className="mt-8 bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6">
                  <p className="text-blue-300 italic mb-4 font-medium">
                    "მე ვაკვირდები შენს პროგრესს და გაძლევ მინიშნებებს. ჩვენ ერთად ვსწავლობთ!"
                  </p>
                  <div className="w-full bg-black/40 rounded-full h-2 overflow-hidden mb-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '75%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-blue-400/70 font-semibold">
                    <span>გააზრება</span>
                    <span>75%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

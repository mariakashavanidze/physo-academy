import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "აუცილებელია ფიზიკის წინასწარი ცოდნა?",
    a: "არა! ჩვენი საწყისი ეტაპი ნულიდან იწყება."
  },
  {
    q: "როგორ მუშაობს ინტერაქტიული ფორმატი?",
    a: "ვიდეოების პასიური ყურების ნაცვლად, თქვენ ჩაერთვებით სიმულირებულ გარემოში. შეცვლით ცვლადებს, ჩაატარებთ ექსპერიმენტებს და უპასუხებთ კითხვებს შემდეგი ეტაპის გასახსნელად."
  },
  {
    q: "მივიღებ თუ არა სერტიფიკატს?",
    a: "დიახ. კურსის დასრულების და საბოლოო ტესტის ჩაბარების შემდეგ, თქვენ მიიღებთ ვერიფიცირებულ სერტიფიკატს."
  },
  {
    q: "ვისთვის არის ეს პლატფორმა შესაფერისი?",
    a: "როგორც სკოლის მოსწავლეებისთვის, ისე სტუდენტებისთვის და უბრალოდ ფიზიკით დაინტერესებული პირებისთვის."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white light:text-slate-900 text-center mb-12">ხშირად დასმული კითხვები</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                className={`border border-white/10 light:border-black/10 rounded-2xl overflow-hidden transition-colors ${isOpen ? 'bg-white/5 light:bg-black/5 border-blue-500/20' : 'bg-[#15181E] light:bg-slate-100 hover:bg-white/[0.04]'}`}
              >
                <button
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span className={`font-semibold ${isOpen ? 'text-blue-400' : 'text-slate-200'}`}>
                    {faq.q}
                  </span>
                  <ChevronDown 
                    className={`text-slate-400 light:text-slate-600 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-400' : ''}`} 
                    size={20} 
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-5 text-slate-400 light:text-slate-600 leading-relaxed sm:pr-12">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

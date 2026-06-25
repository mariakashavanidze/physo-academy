import { motion } from 'motion/react';

const testimonials = [
  {
    quote: "Physics Academy completely changed how I see the world. The interactive visual labs make abstract concepts like electromagnetism feel incredibly tangible.",
    author: "Sarah J.",
    role: "Computer Science Student",
    avatar: "S"
  },
  {
    quote: "I used to struggle memorizing formulas. Here, you learn derivations through problem-solving. It's like Brilliant.org but specifically crafted for physics geeks.",
    author: "Michael T.",
    role: "High School Teacher",
    avatar: "M",
    featured: true
  },
  {
    quote: "The quantum mechanics path is mind-blowing. Physo's hints are perfectly timed to guide you without giving the answer away completely.",
    author: "Elena R.",
    role: "Engineering Major",
    avatar: "E"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 border-y border-white/5 light:border-black/5 bg-white/[0.02] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white light:text-slate-900 mb-6">Loved by Learners</h2>
          <p className="text-slate-400 light:text-slate-600 text-lg">
            Join a community of curious minds who are mastering the fundamental laws of nature.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-3xl border flex flex-col ${
                t.featured 
                ? 'bg-gradient-to-b from-blue-900/40 to-[#15181E] border-blue-500/30 shadow-2xl shadow-blue-900/20' 
                : 'bg-[#15181E] light:bg-slate-100 border-white/10 light:border-black/10'
              }`}
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map(star => (
                  <svg key={star} className={`w-5 h-5 ${t.featured ? 'text-yellow-400' : 'text-blue-400'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-300 light:text-slate-700 leading-relaxed italic flex-1 mb-8">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                  t.featured ? 'bg-blue-500 text-white light:text-slate-900' : 'bg-white/10 light:bg-black/10 text-white light:text-slate-900'
                }`}>
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-white light:text-slate-900">{t.author}</h4>
                  <p className="text-sm text-slate-400 light:text-slate-600">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

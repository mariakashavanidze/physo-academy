import { motion } from 'motion/react';
import { Atom, Divide, Move3d, Zap } from 'lucide-react';
import Mascot from './Mascot';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full py-12 lg:py-20 z-10 flex flex-col justify-center min-h-[85vh]">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl lg:text-7xl font-extrabold text-white light:text-slate-900 tracking-tight leading-[1.1] mb-6">
                პერსონალური
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500"> ტუტორი</span>
              </h1>
              <p className="text-xl text-slate-400 light:text-slate-600 mb-10 max-w-lg mx-auto lg:mx-0">
                თქვენი პერსონალური ტუტორი ფიზიკაში. შექმნილია წამყვანი ექსპერტების მიერ, რათა სწავლა გახდეს მარტივი და სახალისო.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => navigate('/learn/classical-mechanics-intro')}
                  className="px-8 py-4 bg-white/10 light:bg-black/10 border border-white/20 light:border-black/20 rounded-full font-bold text-white light:text-slate-900 hover:bg-white/20 light:hover:bg-black/10 transition-colors text-lg"
                >
                  კურსების დაწყება
                </button>
                <button 
                  onClick={() => navigate('/diagnostic')}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-bold text-white shadow-lg shadow-blue-900/20 hover:scale-105 transition-transform text-lg"
                >
                  დიაგნოსტიკური ტესტი
                </button>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 flex justify-center relative"
          >
            {/* Mascot Container */}
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
              
              <div className="z-10 bg-gradient-to-br from-indigo-900/40 to-slate-900/40 border border-white/10 light:border-black/10 rounded-full p-12 backdrop-blur-xl shrink-0">
                <Mascot size={240} />
              </div>

               {/* Floating Background Particles Around Mascot */}
              <div className="absolute inset-0 pointer-events-none">
                <motion.div animate={{ y: [0, -20, 0], rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} className="absolute -top-4 left-[20%] text-blue-400">
                  <Atom size={40} />
                </motion.div>
                <motion.div animate={{ y: [0, 30, 0], rotate: -360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute bottom-10 -right-4 text-purple-400">
                  <Move3d size={48} />
                </motion.div>
                <motion.div animate={{ y: [0, -15, 0], x: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-8 top-1/2 text-cyan-400">
                  <Divide size={32} />
                </motion.div>
                <motion.div animate={{ y: [0, 20, 0], scale: [1, 1.2, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-10 right-[10%] text-amber-400">
                  <Zap size={32} />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

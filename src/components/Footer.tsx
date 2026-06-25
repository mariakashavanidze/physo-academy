import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import Mascot from './Mascot';

export default function Footer() {
  return (
    <footer className="bg-transparent pt-20 pb-10 border-t border-white/5 light:border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white light:text-slate-900 font-bold">P</span>
              </div>
              <span className="text-xl font-bold text-white light:text-slate-900 tracking-tight">
                Physo
              </span>
            </div>
            <p className="text-slate-400 light:text-slate-600 text-sm leading-relaxed mb-6">
              ჩვენ ვხდით რთულ ფიზიკას მარტივს.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 transition-colors"><Github size={20} /></a>
              <a href="#" className="text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white light:text-slate-900 font-semibold mb-6">პროგრამა</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">კლასიკური მექანიკა</a></li>
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">ელექტრომაგნეტიზმი</a></li>
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">კვანტური ფიზიკა</a></li>
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">თერმოდინამიკა</a></li>
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">ასტროფიზიკა</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white light:text-slate-900 font-semibold mb-6">კომპანია</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">ჩვენ შესახებ</a></li>
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">მასწავლებლები</a></li>
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">კარიერა</a></li>
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">ბლოგი</a></li>
              <li><a href="#" className="text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors">კონტაქტი</a></li>
            </ul>
          </div>

          {/* Callout */}
          <div className="bg-gradient-to-b from-blue-900/20 to-transparent border border-blue-500/20 rounded-2xl p-6 relative overflow-hidden">
            <h4 className="text-white light:text-slate-900 font-bold mb-2 relative z-10">მზად ხარ დასაწყებად?</h4>
            <p className="text-slate-400 light:text-slate-600 text-sm mb-4 relative z-10">დარეგისტრირდი დღესვე და მიიღე 3 გაკვეთილი უფასოდ.</p>
            <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white light:text-slate-900 rounded-lg text-sm font-bold transition-colors relative z-10">
              დაწყება
            </button>
            <div className="absolute -bottom-10 -right-10 opacity-30 pointer-events-none">
              <Mascot size={120} />
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 light:border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest font-bold">
          <p>© {new Date().getFullYear()} Physo</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 light:hover:text-slate-700 transition-colors">კონფიდენციალურობა</a>
            <a href="#" className="hover:text-slate-300 light:hover:text-slate-700 transition-colors">წესები</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

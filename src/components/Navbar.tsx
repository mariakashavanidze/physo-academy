import { motion } from 'motion/react';
import { BookOpen, User as UserIcon, Menu, Sun, Moon, LogOut, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from './ThemeProvider';
import { useAuth } from './AuthProvider';

export default function Navbar() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#05070A]/80 light:bg-[#f8fafc]/80 backdrop-blur-lg border-b border-white/5 light:border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-xl font-bold text-white light:text-slate-900 tracking-tight">
              Physo
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {[7, 8, 9, 10, 11, 12].map(grade => (
              <button
                key={grade}
                onClick={() => navigate(`/learn/class-${grade}`)}
                className="text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900 transition-colors text-sm font-medium"
              >
                მე-{grade}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={toggleTheme}
              className="p-2 text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900 transition-colors rounded-full hover:bg-white/5 light:hover:bg-black/5"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            {user ? (
              <div className="flex items-center gap-4 border-l border-white/10 light:border-black/10 pl-4">
                <button 
                  onClick={() => navigate('/leaderboard')}
                  className="flex items-center gap-2 text-slate-300 light:text-slate-700 hover:text-blue-400 light:hover:text-blue-600 transition-colors"
                >
                  <Trophy size={20} className="text-yellow-500" />
                  <span className="font-semibold">{user.score}</span>
                </button>
                <div 
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => navigate('/profile')}
                >
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border border-white/10 light:border-black/10 bg-[#0f1422] light:bg-white group-hover:border-blue-500 transition-colors" />
                </div>
                <button 
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="text-slate-400 hover:text-red-400 transition-colors p-2"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <>
                <button onClick={() => navigate('/login')} className="text-white light:text-slate-900 hover:text-blue-400 transition-colors text-sm font-semibold px-4 py-2">
                  შესვლა
                </button>
                <button onClick={() => navigate('/register')} className="px-6 py-2 bg-white/5 light:bg-black/5 border border-white/10 light:border-black/10 rounded-full text-sm font-semibold hover:bg-white/10 light:hover:bg-black/10 transition-all active:scale-95 text-white light:text-slate-900">
                  უფასო რეგისტრაცია
                </button>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="p-2 text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900 transition-colors rounded-full"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900 p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

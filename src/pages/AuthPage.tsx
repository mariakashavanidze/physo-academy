import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '../components/AuthProvider';

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const isLoginPath = location.pathname !== '/register';
  
  const [isLogin, setIsLogin] = useState(isLoginPath);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, isLogin ? undefined : name, !isLogin);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-md w-full space-y-8 bg-[#0f1422]/80 light:bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 light:border-black/5 shadow-2xl relative z-10 transition-all">
        <button 
          onClick={() => navigate('/')} 
          className="absolute left-8 top-8 text-slate-400 hover:text-white light:hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="text-center mt-6">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-white font-bold text-2xl">P</span>
            </div>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight mb-2">
            {isLogin ? 'მოგესალმებით კვლავ' : 'შექმენი ანგარიში'}
          </h2>
          <p className="text-slate-400 light:text-slate-500">
            {isLogin ? 'შეიყვანეთ თქვენი მონაცემები სისტემაში შესასვლელად' : 'დაიწყე ფიზიკის შესწავლა Physo-სთან ერთად'}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-300 light:text-slate-700 mb-2">სახელი</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-white/10 light:border-black/10 rounded-xl leading-5 bg-[#05070A]/50 light:bg-slate-50 text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all"
                    placeholder="ჩაწერეთ სახელი"
                  />
                </div>
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-slate-300 light:text-slate-700 mb-2">ელ-ფოსტა</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-white/10 light:border-black/10 rounded-xl leading-5 bg-[#05070A]/50 light:bg-slate-50 text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 light:text-slate-700 mb-2">პაროლი</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-white/10 light:border-black/10 rounded-xl leading-5 bg-[#05070A]/50 light:bg-slate-50 text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {isLogin && (
              <div className="text-sm">
                <a href="#" className="font-medium text-blue-400 hover:text-blue-300">
                  დაგავიწყდათ პაროლი?
                </a>
              </div>
            )}
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-500/20 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
            >
              {isLogin ? 'სისტემაში შესვლა' : 'რეგისტრაცია'}
            </button>
          </div>
          
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10 light:border-black/10" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#0f1422] light:bg-white text-slate-500">ან გააგრძელეთ</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                className="w-full inline-flex justify-center py-3 px-4 border border-white/10 light:border-black/10 rounded-xl shadow-sm bg-white/5 light:bg-slate-50 text-sm font-medium hover:bg-white/10 light:hover:bg-slate-100 transition-colors"
              >
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span>Google-ით შესვლა</span>
              </button>
            </div>
          </div>
        </form>

        <p className="text-center text-sm text-slate-400">
          {isLogin ? 'არ გაქვთ ანგარიში? ' : 'უკვე გაქვთ ანგარიში? '}
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)} 
            className="font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            {isLogin ? 'დარეგისტრირდით' : 'შედით სისტემაში'}
          </button>
        </p>
      </div>
    </div>
  );
}

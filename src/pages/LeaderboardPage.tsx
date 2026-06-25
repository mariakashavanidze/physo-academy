import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy, Medal, Search } from 'lucide-react';
import { useAuth } from '../components/AuthProvider';

// Generate some mock leaderboard data
const DUMMY_USERS = [
  { id: '1', name: 'ლევან მელქაძე', score: 2850, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=levan' },
  { id: '2', name: 'მარიამ გიორგაძე', score: 2740, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mariam' },
  { id: '3', name: 'გიორგი დავითაშვილი', score: 2610, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=giorgi' },
  { id: '4', name: 'ნინო ბერიძე', score: 2150, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nino' },
  { id: '5', name: 'დავით კაპანაძე', score: 1980, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=davit' },
  { id: '6', name: 'სანდრო წერეთელი', score: 1845, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sandro' },
  { id: '7', name: 'ანა მურღულია', score: 1720, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ana' },
];

export default function LeaderboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [search, setSearch] = useState('');

  // Insert current user into leaderboard if exists
  let allUsers = [...DUMMY_USERS];
  if (user && !allUsers.find(u => u.name === user.name)) {
    allUsers.push({ id: user.id, name: user.name, score: user.score, avatar: user.avatar });
  }

  // Sort by score
  allUsers.sort((a, b) => b.score - a.score);

  // Filter
  const filteredUsers = allUsers.filter(u => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <button 
          onClick={() => navigate('/')} 
          className="flex items-center gap-2 text-slate-400 hover:text-white light:hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>მთავარ გვერდზე დაბრუნება</span>
        </button>

        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 shadow-xl shadow-yellow-500/20 mb-2">
            <Trophy size={40} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">ლიდერბორდი</h1>
          <p className="text-slate-400 light:text-slate-500 text-lg max-w-2xl mx-auto">
            შეეჯიბრეთ ათასობით მოსწავლეს მთელი საქართველოდან და ადით რეიტინგის სათავეში!
          </p>
        </div>

        <div className="bg-[#0f1422] light:bg-white border border-white/5 light:border-black/5 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
          
          <div className="relative mb-8 max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-500" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-12 pr-4 py-3 border border-white/10 light:border-black/10 rounded-2xl leading-5 bg-[#05070A] light:bg-slate-50 text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all"
              placeholder="მოძებნეთ მოსწავლე..."
            />
          </div>

          <div className="space-y-4">
            {filteredUsers.map((u, index) => {
              const isCurrentUser = user && user.id === u.id;
              
              let RankIcon = null;
              if (index === 0) RankIcon = <Medal size={28} className="text-yellow-400 drop-shadow-md" />;
              else if (index === 1) RankIcon = <Medal size={28} className="text-slate-300 drop-shadow-md" />;
              else if (index === 2) RankIcon = <Medal size={28} className="text-amber-600 drop-shadow-md" />;

              return (
                <div 
                  key={u.id}
                  className={`flex items-center justify-between p-4 md:p-6 rounded-2xl border transition-all ${
                    isCurrentUser 
                      ? 'bg-blue-500/10 border-blue-500/30 shadow-lg shadow-blue-500/5' 
                      : 'bg-[#05070A]/50 light:bg-slate-50 border-white/5 light:border-black/5 hover:bg-white/5 light:hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="w-10 text-center text-xl font-bold text-slate-500 light:text-slate-400">
                      {RankIcon ? RankIcon : `#${index + 1}`}
                    </div>
                    <img 
                      src={u.avatar} 
                      alt={u.name} 
                      className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-white/10 light:border-black/10 bg-[#0f1422] light:bg-white"
                    />
                    <div>
                      <div className={`font-bold text-lg ${isCurrentUser ? 'text-blue-400' : ''}`}>
                        {u.name} {isCurrentUser && ' (თქვენ)'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <div className="text-xl md:text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                        {u.score}
                      </div>
                      <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold">ქულა</div>
                    </div>
                  </div>
                </div>
              );
            })}
            
            {filteredUsers.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                მომხმარებელი ვერ მოიძებნა
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

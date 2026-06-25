import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit3, Settings, Award, Clock, BookOpen, Flame, Trophy, X, Camera } from 'lucide-react';
import { useAuth } from '../components/AuthProvider';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, updateAvatar } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showSettings, setShowSettings] = useState(false);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateAvatar(url);
    }
  };

  // Preset avatars for quick select
  const PRESET_AVATARS = [
    `https://api.dicebear.com/7.x/avataaars/svg?seed=phys1`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=phys2`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=phys3`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=phys4`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=phys5`,
  ];

  // Mock data for the profile stats and history
  const stats = [
    { label: 'ნასწავლი თემები', value: '12', icon: BookOpen, color: 'text-blue-500' },
    { label: 'სწორი პასუხები', value: '89%', icon: Award, color: 'text-purple-500' },
    { label: 'აქტიური დღეები', value: '5', icon: Flame, color: 'text-orange-500' },
    { label: 'დახარჯული დრო', value: '14 სთ', icon: Clock, color: 'text-emerald-500' },
  ];

  const recentActivity = [
    { title: 'ნიუტონის კანონები', score: '100%', date: 'დღეს', type: 'ამოცანა' },
    { title: 'კინემატიკის საფუძვლები', score: '85%', date: 'გუშინ', type: 'ტესტი' },
    { title: 'დინამიკა - ნაწილი 1', score: '-', date: '3 დღის წინ', type: 'თეორია' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header line with Back */}
        <button 
          onClick={() => navigate('/')} 
          className="flex items-center gap-2 text-slate-400 hover:text-white light:hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>მთავარ გვერდზე დაბრუნება</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* User Profile Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#0f1422] light:bg-white border border-white/5 light:border-black/5 rounded-3xl p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-blue-600/20 to-purple-600/20" />
              
              <div className="relative mt-8 group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-32 h-32 mx-auto rounded-full border-4 border-[#0f1422] light:border-white shadow-xl bg-slate-800 object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-32 h-32 rounded-full bg-black/50 flex flex-col items-center justify-center text-white backdrop-blur-sm">
                    <Camera size={24} className="mb-1" />
                    <span className="text-xs font-semibold">შეცვლა</span>
                  </div>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleAvatarChange} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
              <h1 className="mt-4 text-2xl font-bold">{user.name}</h1>
              <p className="text-slate-400 light:text-slate-500">{user.email}</p>

              <div className="mt-6 flex flex-col items-center gap-2">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-2">მზა ავატარები</p>
                <div className="flex gap-2 justify-center flex-wrap">
                  {PRESET_AVATARS.map((avatar, idx) => (
                    <img 
                      key={idx}
                      src={avatar}
                      alt={`Preset ${idx + 1}`}
                      onClick={() => updateAvatar(avatar)}
                      className="w-10 h-10 rounded-full border-2 border-transparent hover:border-blue-500 cursor-pointer bg-slate-800 transition-all hover:scale-110"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-8 flex justify-center gap-4">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 bg-white/5 light:bg-slate-100 hover:bg-white/10 light:hover:bg-slate-200 rounded-xl transition-colors"
                  title="სურათის ატვირთვა"
                >
                  <Edit3 size={20} className="text-white light:text-slate-900" />
                </button>
                <button 
                  onClick={() => setShowSettings(true)}
                  className="p-3 bg-white/5 light:bg-slate-100 hover:bg-white/10 light:hover:bg-slate-200 rounded-xl transition-colors"
                  title="პარამეტრები"
                >
                  <Settings size={20} className="text-white light:text-slate-900" />
                </button>
              </div>
            </div>

            {/* Rank Card */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-6 text-white text-center shadow-lg shadow-blue-500/10">
              <Trophy size={48} className="mx-auto text-yellow-400 drop-shadow-md mb-4" />
              <div className="text-4xl font-extrabold">{user.score}</div>
              <div className="text-blue-100 mt-1 uppercase text-sm font-semibold tracking-wider">საერთო ქულა</div>
              <div className="mt-4 pt-4 border-t border-white/20 text-sm">
                თქვენი რეიტინგია <strong>#{user.rank}</strong> 🌍
              </div>
            </div>
          </div>

          {/* Stats & Activity */}
          <div className="lg:col-span-2 space-y-8">
            
            <h2 className="text-2xl font-bold px-2">თქვენი პროგრესი</h2>
            
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="bg-[#0f1422] light:bg-white border border-white/5 light:border-black/5 rounded-2xl p-6 hover:border-white/10 light:hover:border-black/10 transition-colors">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 bg-white/5 light:bg-slate-100 rounded-xl ${stat.color}`}>
                        <Icon size={24} />
                      </div>
                    </div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-slate-500 light:text-slate-400 text-sm font-medium">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#0f1422] light:bg-white border border-white/5 light:border-black/5 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-6">ბოლო აქტივობები</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-[#05070A]/50 light:bg-slate-50 rounded-2xl border border-white/5 light:border-black/5 hover:bg-white/5 light:hover:bg-slate-100 transition-colors">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                        <BookOpen size={20} />
                      </div>
                      <div>
                        <div className="font-semibold">{activity.title}</div>
                        <div className="text-sm text-slate-500">{activity.type} • {activity.date}</div>
                      </div>
                    </div>
                    <div className={`font-bold ${activity.score.includes('%') ? 'text-green-500' : 'text-slate-400'}`}>
                      {activity.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#0f1422] light:bg-white border border-white/10 light:border-black/10 w-full max-w-md rounded-3xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setShowSettings(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white light:hover:text-slate-900 transition-colors"
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-6">პარამეტრები</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 light:text-slate-600 mb-2">სახელი</label>
                <input 
                  type="text" 
                  defaultValue={user.name} 
                  disabled
                  className="block w-full px-4 py-3 border border-white/10 light:border-black/10 rounded-xl bg-white/5 light:bg-black/5 text-white light:text-slate-900 opacity-70"
                />
                <p className="text-xs text-slate-500 mt-2">სახელის შეცვლა ამჟამად მიუწვდომელია</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 light:text-slate-600 mb-2">ელ-ფოსტა</label>
                <input 
                  type="email" 
                  defaultValue={user.email} 
                  disabled
                  className="block w-full px-4 py-3 border border-white/10 light:border-black/10 rounded-xl bg-white/5 light:bg-black/5 text-white light:text-slate-900 opacity-70"
                />
              </div>

              <div className="pt-4 border-t border-white/10 light:border-black/10">
                <button className="w-full py-3 text-red-500 hover:bg-red-500/10 rounded-xl font-semibold transition-colors">
                  ანგარიშის წაშლა
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

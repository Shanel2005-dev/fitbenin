import { useState } from 'react';
import { Trophy, Users, Clock } from 'lucide-react';
import { mockChallenges } from '../data/mock';

export default function ChallengesPage() {
  const [joined, setJoined] = useState<string[]>([]);

  const join = (id: string) => {
    setJoined(prev => prev.includes(id) ? prev : [...prev, id]);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-2">
          <Trophy size={26} style={{ color: '#00FF87' }} />
          <h1 className="text-2xl font-bold text-white">Défis communauté</h1>
        </div>
        <p className="text-slate-400 mb-8">Rejoignez des défis collectifs pour rester motivé</p>

        {joined.length > 0 && (
          <div className="rounded-2xl p-4 mb-6" style={{ backgroundColor: 'rgba(0,255,135,0.1)', border: '1px solid rgba(0,255,135,0.3)' }}>
            <p className="text-sm font-medium" style={{ color: '#00FF87' }}>
              Vous participez à {joined.length} défi{joined.length > 1 ? 's' : ''} ! Continuez comme ça 💪
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockChallenges.map(ch => {
            const isJoined = joined.includes(ch.id);
            return (
              <div key={ch.id} className="rounded-2xl p-6" style={{ backgroundColor: '#1e293b', border: isJoined ? '1px solid rgba(0,255,135,0.4)' : 'none' }}>
                <div className="text-4xl mb-4 text-center">{ch.reward.split(' ')[1]}</div>
                <span className="text-xs px-2 py-1 rounded-full font-medium bg-slate-700 text-slate-300">{ch.category}</span>
                <h3 className="font-bold text-white text-lg mt-3 mb-2">{ch.title}</h3>
                <p className="text-slate-400 text-sm mb-5">{ch.description}</p>
                <div className="space-y-2 mb-5 text-sm">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="flex items-center gap-2"><Users size={14} />Participants</span>
                    <span className="font-medium text-white">{ch.participants + (isJoined ? 1 : 0)}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="flex items-center gap-2"><Clock size={14} />Durée</span>
                    <span className="font-medium text-white">{ch.duration} jours</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="flex items-center gap-2"><Trophy size={14} />Récompense</span>
                    <span className="font-medium" style={{ color: '#00FF87' }}>{ch.reward}</span>
                  </div>
                </div>
                <button
                  onClick={() => join(ch.id)}
                  className="w-full py-3 rounded-xl font-bold text-sm transition-all"
                  style={isJoined ? { backgroundColor: '#1e293b', color: '#00FF87', border: '1px solid #00FF87' } : { backgroundColor: '#00FF87', color: '#0F172A' }}
                >
                  {isJoined ? '✓ Défi rejoint !' : 'Rejoindre le défi'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

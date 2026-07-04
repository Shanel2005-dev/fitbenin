import { Star, MapPin, MessageCircle } from 'lucide-react';
import { mockCoaches } from '../data/mock';
import { useState } from 'react';

export default function CoachesPage() {
  const [selectedCoach, setSelectedCoach] = useState<string | null>(null);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Nos coachs certifiés</h1>
        <p className="text-slate-400 mb-8">Des professionnels du sport qui vous accompagnent vers vos objectifs</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockCoaches.map(coach => (
            <div key={coach.id} className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#1e293b' }}>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <img src={coach.avatar} alt={coach.name} className="w-16 h-16 rounded-2xl object-cover" />
                  <div>
                    <p className="font-bold text-white">{coach.name}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin size={11} className="text-slate-400" />
                      <span className="text-xs text-slate-400">{coach.location}</span>
                    </div>
                    {coach.available ? (
                      <span className="text-xs mt-1 inline-block px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(0,255,135,0.15)', color: '#00FF87' }}>Disponible</span>
                    ) : (
                      <span className="text-xs mt-1 inline-block px-2 py-0.5 rounded-full bg-slate-700 text-slate-400">Indisponible</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {coach.specialty.map(s => (
                    <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">{s}</span>
                  ))}
                </div>

                <p className="text-slate-400 text-sm mb-4 line-clamp-3">{coach.bio}</p>

                <div className="flex items-center justify-between mb-4 text-sm">
                  <span className="flex items-center gap-1 text-yellow-400 font-medium"><Star size={14} fill="currentColor" />{coach.rating} ({coach.reviewCount})</span>
                  <span className="font-bold" style={{ color: '#00FF87' }}>{coach.sessionPrice.toLocaleString()} F/séance</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCoach(selectedCoach === coach.id ? null : coach.id)}
                    className="flex-1 py-2 rounded-xl text-sm font-medium border border-slate-600 text-white hover:border-green-400 transition-colors"
                  >
                    Voir profil
                  </button>
                  <button className="flex-1 py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2" style={{ backgroundColor: '#00FF87', color: '#0F172A' }}>
                    <MessageCircle size={14} />Contacter
                  </button>
                </div>

                {selectedCoach === coach.id && (
                  <div className="mt-4 pt-4 border-t border-slate-700 text-sm text-slate-300">
                    <p><strong className="text-white">Expérience :</strong> {coach.experience} ans</p>
                    <p className="mt-1">{coach.bio}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

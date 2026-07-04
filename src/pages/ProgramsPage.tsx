import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Zap } from 'lucide-react';
import { mockPrograms, categories } from '../data/mock';
import { useFitStore } from '../store/fitStore';

export default function ProgramsPage() {
  const [activeLevel, setActiveLevel] = useState('Tous');
  const { activeProgram, startProgram } = useFitStore();

  const levels = ['Tous', 'débutant', 'intermédiaire', 'avancé'];
  const filtered = mockPrograms.filter(p => activeLevel === 'Tous' || p.level === activeLevel);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-white mb-6">Programmes d'entraînement</h1>

        <div className="flex gap-2 flex-wrap mb-8">
          {levels.map(l => (
            <button key={l} onClick={() => setActiveLevel(l)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all capitalize"
              style={activeLevel === l ? { backgroundColor: '#00FF87', color: '#0F172A' } : { backgroundColor: '#1e293b', color: '#94a3b8' }}>
              {l}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map(program => (
            <div key={program.id} className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#1e293b' }}>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs px-2 py-1 rounded-full capitalize font-medium"
                    style={{ backgroundColor: 'rgba(0,255,135,0.15)', color: '#00FF87' }}>{program.level}</span>
                  <div className="flex items-center gap-3 text-slate-400 text-xs">
                    <span className="flex items-center gap-1"><Clock size={12} />{program.duration} jours</span>
                    <span className="flex items-center gap-1"><Zap size={12} />{program.category}</span>
                  </div>
                </div>
                <h3 className="font-bold text-white text-lg mb-2">{program.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{program.description}</p>
                <p className="text-slate-500 text-xs mb-4">{program.sessions.length} séances</p>
                <div className="flex gap-3">
                  <Link to={`/programs/${program.id}`}
                    className="flex-1 text-center py-2 rounded-xl text-sm font-medium border border-slate-600 text-white hover:border-green-400 transition-colors">
                    Voir le programme
                  </Link>
                  <button
                    onClick={() => startProgram(program.id)}
                    className="flex-1 py-2 rounded-xl text-sm font-bold transition-opacity hover:opacity-90"
                    style={{ backgroundColor: activeProgram === program.id ? '#1e293b' : '#00FF87', color: activeProgram === program.id ? '#00FF87' : '#0F172A', border: activeProgram === program.id ? '1px solid #00FF87' : 'none' }}
                  >
                    {activeProgram === program.id ? '✓ En cours' : 'Démarrer'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

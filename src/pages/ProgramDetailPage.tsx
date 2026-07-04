import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Circle } from 'lucide-react';
import { mockPrograms } from '../data/mock';
import { useFitStore } from '../store/fitStore';

export default function ProgramDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const program = mockPrograms.find(p => p.id === id);
  const { completedSessions, completeSession, startProgram, activeProgram } = useFitStore();

  if (!program) return <div className="text-center py-20 text-slate-400">Programme introuvable</div>;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 text-sm">
          <ArrowLeft size={16} />Retour
        </button>

        <div className="rounded-2xl p-6 mb-6" style={{ backgroundColor: '#1e293b' }}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs px-2 py-1 rounded-full capitalize font-medium" style={{ backgroundColor: 'rgba(0,255,135,0.15)', color: '#00FF87' }}>{program.level}</span>
            <span className="text-slate-400 text-sm">{program.duration} jours · {program.category}</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-3">{program.title}</h1>
          <p className="text-slate-400">{program.description}</p>
          <button
            onClick={() => startProgram(program.id)}
            className="mt-5 px-8 py-3 rounded-xl font-bold text-sm"
            style={{ backgroundColor: activeProgram === program.id ? '#1e293b' : '#00FF87', color: activeProgram === program.id ? '#00FF87' : '#0F172A', border: activeProgram === program.id ? '1px solid #00FF87' : 'none' }}
          >
            {activeProgram === program.id ? '✓ Programme actif' : 'Démarrer ce programme'}
          </button>
        </div>

        {program.sessions.map(session => {
          const done = completedSessions.includes(session.id);
          return (
            <div key={session.id} className="rounded-2xl p-5 mb-4" style={{ backgroundColor: '#1e293b', borderLeft: done ? '3px solid #00FF87' : '3px solid #334155' }}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {done ? <CheckCircle size={20} style={{ color: '#00FF87' }} /> : <Circle size={20} className="text-slate-600" />}
                  <div>
                    <h3 className="font-bold text-white">{session.name}</h3>
                    <p className="text-slate-400 text-sm">{session.duration} minutes</p>
                  </div>
                </div>
                {!done && (
                  <button onClick={() => completeSession(session.id)}
                    className="text-sm px-4 py-2 rounded-lg font-medium" style={{ backgroundColor: '#00FF87', color: '#0F172A' }}>
                    Marquer terminé
                  </button>
                )}
              </div>
              <div className="space-y-2 pl-8">
                {session.exercises.map((ex, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-700">
                    <span className="text-white text-sm">{ex.name}</span>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span>{ex.sets} séries × {ex.reps}</span>
                      <span>Repos: {ex.rest}s</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

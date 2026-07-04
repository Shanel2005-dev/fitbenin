import { mockStats, mockPrograms } from '../data/mock';
import { useFitStore } from '../store/fitStore';
import { Link } from 'react-router-dom';
import { Flame, Target, Clock, TrendingDown } from 'lucide-react';

export default function DashboardPage() {
  const { activeProgram, completedSessions } = useFitStore();
  const program = mockPrograms.find(p => p.id === activeProgram);
  const progress = program ? Math.round((completedSessions.length / program.sessions.length) * 100) : 0;

  const maxWeight = Math.max(...mockStats.weight);
  const minWeight = Math.min(...mockStats.weight);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Tableau de bord</h1>
        <p className="text-slate-400 mb-8">Bienvenue, Kofi ! Continuez vos efforts 💪</p>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Flame, label: 'Calories brûlées', value: '1 950', sub: 'aujourd\'hui', color: '#FF6B35' },
            { icon: Target, label: 'Objectif weight', value: '75 kg', sub: 'dans 30 jours', color: '#00FF87' },
            { icon: Clock, label: 'Séances cette sem.', value: '4/5', sub: 'objectif atteint', color: '#7C3AED' },
            { icon: TrendingDown, label: 'Poids actuel', value: '78 kg', sub: '-4 kg depuis début', color: '#00FF87' },
          ].map(kpi => (
            <div key={kpi.label} className="rounded-2xl p-4" style={{ backgroundColor: '#1e293b' }}>
              <kpi.icon size={20} style={{ color: kpi.color }} className="mb-2" />
              <p className="text-2xl font-bold text-white">{kpi.value}</p>
              <p className="text-xs text-slate-500 mt-1">{kpi.label}</p>
              <p className="text-xs mt-0.5" style={{ color: kpi.color }}>{kpi.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Weight chart */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#1e293b' }}>
            <h2 className="font-bold text-white mb-5">Évolution du poids (7 derniers jours)</h2>
            <div className="flex items-end gap-2 h-40">
              {mockStats.weight.map((w, i) => {
                const height = ((w - minWeight) / (maxWeight - minWeight || 1)) * 60 + 40;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs text-slate-400">{w}</span>
                    <div className="w-full rounded-t-lg transition-all" style={{ height: `${height}px`, backgroundColor: '#00FF87', opacity: 0.7 + i * 0.04 }} />
                    <span className="text-xs text-slate-500">{mockStats.labels[i]}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active program */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#1e293b' }}>
            <h2 className="font-bold text-white mb-4">Programme actif</h2>
            {program ? (
              <div>
                <h3 className="font-semibold text-white mb-2">{program.title}</h3>
                <p className="text-sm text-slate-400 mb-4">{program.description}</p>
                <div className="mb-2 flex justify-between text-xs text-slate-400">
                  <span>Progression</span>
                  <span style={{ color: '#00FF87' }}>{completedSessions.length}/{program.sessions.length} séances</span>
                </div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden mb-4">
                  <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, backgroundColor: '#00FF87' }} />
                </div>
                <h4 className="text-sm font-medium text-slate-300 mb-3">Séances</h4>
                {program.sessions.map(s => (
                  <div key={s.id} className="flex items-center justify-between py-2 border-b border-slate-700">
                    <span className="text-sm text-white">{s.name}</span>
                    {completedSessions.includes(s.id) ? (
                      <span className="text-xs" style={{ color: '#00FF87' }}>✓ Complété</span>
                    ) : (
                      <Link to={`/programs/${program.id}`} className="text-xs px-3 py-1 rounded-lg font-medium" style={{ backgroundColor: '#00FF87', color: '#0F172A' }}>
                        Commencer
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <Link to="/programs" className="block text-center py-8 text-slate-400 hover:text-green-400">
                Choisir un programme →
              </Link>
            )}
          </div>
        </div>

        {/* Calories chart */}
        <div className="rounded-2xl p-5 mt-6" style={{ backgroundColor: '#1e293b' }}>
          <h2 className="font-bold text-white mb-5">Calories brûlées cette semaine</h2>
          <div className="flex items-end gap-3 h-32">
            {mockStats.calories.map((cal, i) => {
              const max = Math.max(...mockStats.calories);
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t-lg" style={{ height: `${(cal / max) * 100}px`, backgroundColor: '#7C3AED', minHeight: 8 }} />
                  <span className="text-xs text-slate-500">{mockStats.labels[i]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

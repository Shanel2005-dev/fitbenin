import { Link } from 'react-router-dom';
import { Dumbbell, Phone, Mail, MapPin, Heart } from 'lucide-react';

const PRIMARY = '#00FF87';
const BG = '#0F172A';

export default function Footer() {
  return (
    <footer className="text-gray-400" style={{ backgroundColor: BG }}>
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: PRIMARY }}>
              <Dumbbell size={16} className="text-gray-900" />
            </div>
            <span className="text-white font-extrabold text-base">Fit<span style={{ color: PRIMARY }}>Bénin</span></span>
          </div>
          <p className="text-sm leading-relaxed">Votre coach sportif numérique au Bénin. Programmes, défis et suivi de vos performances quotidiennes.</p>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Entraînement</h4>
          <ul className="space-y-2 text-sm">
            {[{ to: '/programs', l: 'Programmes' }, { to: '/coaches', l: 'Nos coachs' }, { to: '/challenges', l: 'Défis' }, { to: '/dashboard', l: 'Mon tableau de bord' }].map(({ to, l }) => (
              <li key={l}><Link to={to} className="hover:text-white transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Disciplines</h4>
          <ul className="space-y-2 text-sm">
            {['Musculation', 'Cardio', 'Yoga', 'Boxe', 'Course à pied'].map((s) => (
              <li key={s}><Link to="/programs" className="hover:text-white transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" style={{ color: PRIMARY }} /><span>Cotonou, Bénin</span></li>
            <li className="flex items-center gap-2"><Phone size={14} style={{ color: PRIMARY }} /><span>+229 21 30 99 00</span></li>
            <li className="flex items-center gap-2"><Mail size={14} style={{ color: PRIMARY }} /><span>contact@fitbenin.bj</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2026 FitBénin. Tous droits réservés.</p>
          <p className="flex items-center gap-1">Fait avec <Heart size={10} fill={PRIMARY} style={{ color: PRIMARY }} /> au Bénin</p>
        </div>
      </div>
    </footer>
  );
}

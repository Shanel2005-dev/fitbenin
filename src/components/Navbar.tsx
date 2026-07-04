import { Link } from 'react-router-dom';
import { Dumbbell, LayoutDashboard, Users, Trophy, BookOpen } from 'lucide-react';

export default function Navbar() {
  return (
    <nav style={{ backgroundColor: '#0F172A' }} className="text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <Dumbbell size={22} style={{ color: '#00FF87' }} />
          <span>Fit<span style={{ color: '#00FF87' }}>Bénin</span></span>
        </Link>
        <div className="flex items-center gap-5 text-sm font-medium">
          <Link to="/dashboard" className="flex items-center gap-1 hover:text-green-400 transition-colors"><LayoutDashboard size={16} />Tableau de bord</Link>
          <Link to="/programs" className="flex items-center gap-1 hover:text-green-400 transition-colors"><BookOpen size={16} />Programmes</Link>
          <Link to="/coaches" className="flex items-center gap-1 hover:text-green-400 transition-colors"><Users size={16} />Coachs</Link>
          <Link to="/challenges" className="flex items-center gap-1 hover:text-green-400 transition-colors"><Trophy size={16} />Défis</Link>
        </div>
      </div>
    </nav>
  );
}

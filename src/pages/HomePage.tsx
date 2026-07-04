import { Link } from 'react-router-dom';
import { Dumbbell, Users, Trophy, TrendingUp } from 'lucide-react';
import { mockChallenges, mockPrograms, mockCoaches } from '../data/mock';

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[620px] flex items-center">
        <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1400&q=90" alt="Hero" className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(3,5,15,0.92)0%,rgba(4,7,20,0.76)60%,rgba(2,3,10,0.68)100%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center text-white w-full">
          <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold mb-7 uppercase tracking-widest" style={{ backgroundColor:'rgba(255,255,255,0.12)', border:'1px solid rgba(255,255,255,0.28)', color:'rgba(255,255,255,0.92)' }}>
            <Dumbbell size={13} /> Coach sportif numérique au Bénin
          </div>
          <h1 className="font-extrabold leading-tight tracking-tight mb-5 drop-shadow-xl" style={{ fontSize:'clamp(2.6rem,6vw,4rem)', textShadow:'0 2px 24px rgba(0,0,0,0.6)' }}>
            Transforme ton corps,<br /><span style={{ color:'#00FF87' }}>dépasse tes limites</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto" style={{ color:'rgba(255,255,255,0.82)', textShadow:'0 1px 8px rgba(0,0,0,0.6)' }}>
            Programmes personnalisés, coachs certifiés et défis communautaires pour atteindre tes objectifs sportifs.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <Link to="/programs" className="font-bold px-8 py-4 rounded-xl transition-all hover:scale-105" style={{ backgroundColor:'#00FF87', color:'#111', boxShadow:'0 8px 30px rgba(0,0,0,0.3)' }}>Voir les programmes</Link>
            <Link to="/coaches" className="font-semibold px-8 py-4 rounded-xl transition-all hover:bg-white/20" style={{ border:'2px solid rgba(255,255,255,0.45)', color:'#fff', backdropFilter:'blur(8px)', backgroundColor:'rgba(255,255,255,0.08)' }}>Nos coachs</Link>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-14">
            {[{val:'50+',lbl:'Programmes'},{val:'20',lbl:'Coachs certifiés'},{val:'3 000+',lbl:'Membres actifs'},{val:'30',lbl:'Défis en cours'}].map(({val,lbl})=>(
              <div key={lbl} className="text-center"><p className="text-3xl font-extrabold drop-shadow" style={{color:'#00FF87'}}>{val}</p><p className="text-sm font-medium mt-0.5" style={{color:'rgba(255,255,255,0.65)'}}>{lbl}</p></div>
            ))}
          </div>
        </div>
      </section>
  );
}

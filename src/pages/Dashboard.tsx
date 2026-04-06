import { useTournament } from '../hooks/useTournament';
import { Link } from 'react-router-dom';
import { Swords, Trophy, LayoutGrid, Zap } from 'lucide-react';
import Badge from '../components/ui/Badge';
import GlassCard from '../components/ui/GlassCard';
import SectionHeader from '../components/ui/SectionHeader';
import TournamentCard from '../components/tournament/TournamentCard';

const Dashboard: React.FC = () => {
  const { tournaments, deleteTournament } = useTournament();

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8">
        <div className="space-y-6 text-center md:text-left">
          <Badge icon={<Zap className="h-3.5 w-3.5 fill-current" />} variant="glow">
            Нокаут-система
          </Badge>
          <h1 className="font-black uppercase italic flex flex-col leading-[0.8] select-none">
            <span className="text-[clamp(3rem,20vw,10rem)] tracking-tight text-white">Арена</span>
            <span className="text-[clamp(1.2rem,5vw,2.5rem)] text-primary not-italic tracking-[0.25em] flex justify-between w-full pt-2">
              <span>ж</span><span>д</span><span>е</span><span>т</span>&nbsp;
              <span>г</span><span>е</span><span>р</span><span>о</span><span>е</span><span>в</span>
            </span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-lg font-medium leading-relaxed opacity-80 pt-4">
            Управляй турниром, веди участников к финалу и приведи чемпиона в зал славы
          </p>
        </div>
        
        <Link 
          to="/setup" 
          className="group relative flex h-38 w-full md:w-64 items-center justify-center overflow-hidden rounded-3xl bg-primary text-white transition-all hover:scale-[1.02] active:scale-95 shadow-2xl shadow-primary/40"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
          <div className="flex flex-col items-center gap-2 relative z-10 transition-transform group-hover:scale-110">
            <Swords className="h-12 w-12 stroke-[2px] mb-1" />
            <span className="font-black text-lg uppercase tracking-tight">Новая битва</span>
          </div>
        </Link>
      </div>

      <div className="space-y-6">
        <SectionHeader 
          icon={LayoutGrid} 
          title="Ваши события" 
          count={tournaments.length} 
        />

        {tournaments.length === 0 ? (
          <GlassCard className="p-16 text-center space-y-6 overflow-hidden">
            <div className="relative z-10 flex flex-col items-center">
              <div className="bg-background/80 h-20 w-20 rounded-2xl border border-white/10 flex items-center justify-center mb-4 rotate-3 group-hover:rotate-0 transition-transform">
                <Trophy className="h-10 w-10 text-primary opacity-30" />
              </div>
              <h3 className="text-2xl font-bold">Список пуст</h3>
              <p className="text-muted-foreground max-w-xs mx-auto text-sm leading-relaxed mb-6">
                Создайте свой первый чемпионат, чтобы начать отслеживать победителей.
              </p>
              <Link 
                to="/setup" 
                className="bg-white/10 hover:bg-white/20 border border-white/10 px-8 py-3 rounded-2xl font-bold transition-all text-sm uppercase tracking-widest"
              >
                Создать сейчас
              </Link>
            </div>
          </GlassCard>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tournaments.map((t, index) => (
              <TournamentCard 
                key={t.id} 
                tournament={t} 
                index={index} 
                onDelete={deleteTournament} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
import { useTournament } from '../hooks/useTournament';
import { Trophy, Zap } from 'lucide-react';
import WinnerCard from '../components/tournament/WinnerCard';
import SectionHeader from '../components/ui/SectionHeader';

const HallOfFame: React.FC = () => {
  const { tournaments } = useTournament();

  const winners = tournaments
    .filter((t) => t.status === 'finished')
    .map((t) => {
      const finalRound = Math.max(...t.matches.map(m => m.round));
      const finalMatch = t.matches.find(m => m.round === finalRound);
      const winner = t.participants.find((p) => p.id === finalMatch?.winnerId);
      return { tournament: t, winner };
    })
    .filter((entry) => entry.winner);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <header className="relative pt-24 pb-16 px-6 md:px-10 flex flex-col items-center text-center overflow-hidden">
        <div className="z-10 flex flex-col items-center gap-4 w-full animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest ring-1 ring-primary/20">
            <Zap className="h-3 w-3 fill-current" />
            Легенды Арены
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase text-white leading-[0.85]">
            Зал <span className="text-primary not-italic">Славы</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl font-medium tracking-tight opacity-80">
            Здесь хранятся имена тех, кто прошел сквозь огонь сражений и вписал себя в историю
          </p>
        </div>
      </header>

      <div className="space-y-6">
        <SectionHeader 
          icon={Trophy} 
          title="Чемпионы" 
          count={winners.length} 
        />

        {winners.length === 0 ? (
          <div className="p-16 text-center space-y-6 overflow-hidden rounded-3xl border border-white/5 bg-white/[0.03]">
            <div className="relative z-10 flex flex-col items-center">
              <div className="bg-primary/10 h-20 w-20 rounded-2xl border border-primary/20 flex items-center justify-center mb-4 rotate-3 group-hover:rotate-0 transition-transform">
                <Trophy className="h-10 w-10 text-primary opacity-30" />
              </div>
              <h3 className="text-2xl font-bold italic uppercase tracking-widest">Трон пуст</h3>
              <p className="text-muted-foreground max-w-xs mx-auto text-sm leading-relaxed mb-6">
                Герои ещё не проявили себя. Завeршите свой первый турнир, чтобы открыть зал славы.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {winners.map((entry, index) => (
              <WinnerCard 
                key={entry.tournament.id}
                tournament={entry.tournament}
                winner={entry.winner!}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HallOfFame;
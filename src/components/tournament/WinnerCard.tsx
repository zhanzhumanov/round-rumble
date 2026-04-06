import { Calendar, Trophy, Medal } from 'lucide-react';
import type { Tournament, Participant } from '../../types/tournament';
import GlassCard from '../ui/GlassCard';
import ParticipantAvatar from './ParticipantAvatar';

interface WinnerCardProps {
  tournament: Tournament;
  winner: Participant;
  index: number;
}

const WinnerCard: React.FC<WinnerCardProps> = ({ tournament, winner, index }) => {
  return (
    <GlassCard 
      className="p-8 group hover:bg-white/[0.06] hover:border-primary/50 transition-all animate-in fade-in zoom-in duration-700 shadow-2xl relative overflow-hidden flex flex-col items-center text-center"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Decorative Background Icon */}
      <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
        <Trophy className="h-48 w-48 rotate-12" />
      </div>

      <div className="relative z-10 space-y-6 w-full flex flex-col items-center">
        <ParticipantAvatar 
          participant={winner} 
          size="xl" 
          isChampion={true} 
        />
        
        <div className="space-y-4 w-full">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px]">
              <Medal className="h-3 w-3" />
              Абсолютный чемпион
            </div>
            <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">
              {winner.name}
            </h3>
          </div>
          
          <div className="pt-4 border-t border-white/5 space-y-3 w-full">
            <div className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">
              Победа в турнире
            </div>
            <div className="text-xl font-bold italic uppercase tracking-tight text-primary/80">
              {tournament.name}
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-muted-foreground/40 pt-2">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(tournament.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default WinnerCard;

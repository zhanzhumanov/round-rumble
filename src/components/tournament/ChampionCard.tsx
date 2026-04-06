import { Trophy } from 'lucide-react';
import type { Participant } from '../../types/tournament';
import GlassCard from '../ui/GlassCard';
import ParticipantAvatar from './ParticipantAvatar';
import { cn } from '../../utils/cn';

interface ChampionCardProps {
  winner: Participant;
  className?: string;
}

const ChampionCard: React.FC<ChampionCardProps> = ({ winner, className }) => {
  return (
    <div className={cn("flex flex-col items-center gap-8 animate-in zoom-in fade-in duration-1000 delay-500 fill-mode-both", className)}>
      <div className="relative">
        <div className="absolute inset-0 bg-yellow-500/20 blur-3xl animate-pulse rounded-full" />
        <Trophy className="h-20 w-20 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)] relative z-10 animate-bounce duration-[2000ms]" />
      </div>

      <GlassCard className="p-10 flex flex-col items-center gap-6 border-yellow-500/30 bg-yellow-500/[0.02] shadow-[0_0_50px_rgba(250,204,21,0.1)] min-w-[320px]">
        <ParticipantAvatar 
          participant={winner} 
          size="xl" 
          isChampion={true}
        />
        
        <div className="text-center space-y-2">
          <div className="text-yellow-500 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">
            Абсолютный чемпион
          </div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">
            {winner.name}
          </h2>
          <p className="text-muted-foreground/60 text-xs font-medium tracking-widest uppercase">
            Легенда Арены
          </p>
        </div>
      </GlassCard>
    </div>
  );
};

export default ChampionCard;

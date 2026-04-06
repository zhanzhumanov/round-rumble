import { useState } from 'react';
import { X, Check } from 'lucide-react';
import type { Participant, Match } from '../../types/tournament';
import ParticipantAvatar from './ParticipantAvatar';
import { cn } from '../../utils/cn';

interface MatchCardProps {
  match: Match;
  tournamentId: string;
  onScoreUpdate: (tId: string, mId: string, scores: [number, number]) => void;
  isVertical?: boolean;
  isLocked?: boolean;
  className?: string;
}

const MatchCard: React.FC<MatchCardProps> = ({ 
  match, 
  tournamentId, 
  onScoreUpdate, 
  isVertical = true, 
  isLocked = false,
  className 
}) => {
  const [editing, setEditing] = useState(false);
  const [s1, setS1] = useState(match.scores[0]?.toString() || '0');
  const [s2, setS2] = useState(match.scores[1]?.toString() || '0');
  
  const isEven = match.position % 2 === 0;

  const handleSave = (e: React.MouseEvent) => { 
    e.stopPropagation();
    onScoreUpdate(tournamentId, match.id, [parseInt(s1) || 0, parseInt(s2) || 0]); 
    setEditing(false); 
  };

  const renderParticipantRow = (p: Participant | null, score: number | null, isWinner: boolean) => (
    <div className={cn(
      "flex items-center justify-between p-4 rounded-2xl transition-all", 
      isWinner ? "text-primary" : "text-foreground/60", 
      !p && "italic opacity-20"
    )}>
      <div className="flex items-center gap-4 shrink-1 overflow-visible">
        <ParticipantAvatar 
          participant={p || { id: 'unknown', name: '?' } as Participant} 
          isWinner={isWinner} 
          size="sm" 
        />
        <span className="truncate text-sm font-bold tracking-tight">
          {p ? p.name : (match.round === 0 ? "Пропуск" : "Авто-проход")}
        </span>
      </div>
      <div className={cn(
        "h-8 w-8 flex items-center justify-center rounded-full text-sm font-black transition-all",
        isWinner ? "bg-primary/20 text-primary border border-primary/30" : "bg-white/5 text-muted-foreground"
      )}>
        {score ?? "—"}
      </div>
    </div>
  );

  return (
    <div className={cn("group relative", className)}>
      <div
        className={cn(
          "w-[300px] bg-white/[0.03] border border-white/5 p-3 rounded-[2rem] transition-all backdrop-blur-3xl relative z-10 cursor-pointer shadow-none",
          match.winnerId && "border-primary/20",
          !isLocked ? "hover:bg-white/[0.06] hover:border-white/10" : "cursor-default opacity-80"
        )}
        onClick={() => !isLocked && setEditing(true)}
      >
        <div className="space-y-2">
          {renderParticipantRow(match.participants[0], match.scores[0], match.winnerId === match.participants[0]?.id && !!match.winnerId)}
          <div className="h-px bg-white/5 mx-5" />
          {renderParticipantRow(match.participants[1], match.scores[1], match.winnerId === match.participants[1]?.id && !!match.winnerId)}
        </div>

        {/* MODAL EDITING UI */}
        {editing && !isLocked && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl rounded-[2rem] border border-primary/30 p-6 flex flex-col justify-center items-center gap-4 z-20 animate-in fade-in zoom-in-95 duration-200">
            <span className="text-[9px] font-black uppercase text-primary/60 tracking-[0.3em]">
              {match.participants.filter(p => p !== null).length === 1 ? "Техническая победа" : "Счёт матча"}
            </span>
            
            <div className="flex items-center gap-3">
              <input
                type="number"
                className="w-14 h-14 bg-white/[0.06] border border-white/10 rounded-2xl text-center text-2xl font-black outline-none focus:border-primary/50 focus:bg-white/[0.08] text-white transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                value={s1}
                onChange={e => setS1(e.target.value)}
                autoFocus
                onClick={(e) => e.stopPropagation()}
              />
              <span className="text-primary/40 font-black text-xl">:</span>
              <input
                type="number"
                className="w-14 h-14 bg-white/[0.06] border border-white/10 rounded-2xl text-center text-2xl font-black outline-none focus:border-primary/50 focus:bg-white/[0.08] text-white transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                value={s2}
                onChange={e => setS2(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="w-10 h-10 bg-primary/20 border border-primary/30 text-primary rounded-xl flex items-center justify-center hover:bg-primary/30 active:scale-95 transition-all"
              >
                <Check className="h-4 w-4" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setEditing(false); }}
                className="w-10 h-10 bg-white/[0.05] border border-white/10 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-white/10 hover:text-white active:scale-95 transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* CONNECTOR LINES */}
      {match.nextMatchId && isVertical && (
        <div className="absolute left-1/2 -bottom-12 -translate-x-1/2 w-full h-12 pointer-events-none transition-all duration-300">
          <div className="absolute left-1/2 top-0 w-px h-full bg-primary/20 -translate-x-1/2" />
          <div
            className={cn(
              "absolute bottom-0 h-px bg-primary/20 transition-all",
              isEven ? "left-1/2" : "right-1/2"
            )}
            style={{ width: 'calc(50% + 3rem)' }}
          />
        </div>
      )}
    </div>
  );
};

export default MatchCard;
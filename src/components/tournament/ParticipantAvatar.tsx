import { Medal, Trophy } from 'lucide-react';
import type { Participant } from '../../types/tournament';
import { cn } from '../../utils/cn';

interface ParticipantAvatarProps {
  participant?: Participant | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isWinner?: boolean;
  isChampion?: boolean;
  className?: string;
}

const ParticipantAvatar: React.FC<ParticipantAvatarProps> = ({ 
  participant, 
  size = 'md', 
  isWinner = false, 
  isChampion = false,
  className
}) => {
  const sizes = {
    sm: "h-8 w-8 text-[8px]",
    md: "h-12 w-12 text-xs",
    lg: "h-20 w-20 text-xl",
    xl: "h-32 w-32 text-3xl"
  };

  const badgeSizes = {
    sm: "h-3 w-3 -right-0.5 -bottom-0.5",
    md: "h-5 w-5 -right-1 -bottom-1",
    lg: "h-8 w-8 -right-1.5 -bottom-1.5",
    xl: "h-12 w-12 -right-2 -bottom-2"
  };

  // Safe check for participant and initials
  const initials = participant?.name ? participant.name.charAt(0).toUpperCase() : '?';
  const name = participant?.name || 'Unknown';

  return (
    <div className={cn("relative shrink-0 select-none", className)}>
      <div 
        className={cn(
          "rounded-full flex items-center justify-center font-black transition-all border-2",
          sizes[size],
          isChampion 
            ? "bg-gradient-to-br from-yellow-400 to-amber-600 border-yellow-300 text-white shadow-[0_0_20px_rgba(251,191,36,0.3)] scale-110" 
            : isWinner
              ? "bg-primary border-primary-foreground/30 text-white shadow-[0_0_15px_rgba(var(--primary),0.2)]"
              : "bg-white/[0.05] border-white/10 text-muted-foreground"
        )}
        title={name}
      >
        {initials}
      </div>

      {(isWinner || isChampion) && (
        <div className={cn(
          "absolute rounded-full shadow-lg border animate-in zoom-in duration-300 flex items-center justify-center",
          badgeSizes[size],
          isChampion 
            ? "bg-gradient-to-br from-yellow-400 to-amber-600 border-yellow-200" 
            : "bg-primary border-primary-foreground/20"
        )}>
          {isChampion ? (
            <Trophy className={cn("text-white drop-shadow-sm", size === 'xl' ? "h-6 w-6" : "h-3 w-3")} />
          ) : (
            <Medal className={cn("text-white drop-shadow-sm", size === 'xl' ? "h-6 w-6" : "h-3 w-3")} />
          )}
        </div>
      )}
    </div>
  );
};

export default ParticipantAvatar;

import { Link } from 'react-router-dom';
import { Trophy, Calendar, ExternalLink, Trash2 } from 'lucide-react';
import type { Tournament } from '../../types/tournament';
import Badge from '../ui/Badge';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';

interface TournamentCardProps {
  tournament: Tournament;
  index: number;
  onDelete: (id: string) => void;
}

const TournamentCard: React.FC<TournamentCardProps> = ({ tournament, index, onDelete }) => {
  return (
    <GlassCard 
      className="p-8 group bg-white/[0.03] hover:bg-white/[0.06] hover:border-primary/50 hover:-translate-y-1 animate-in fade-in zoom-in duration-500 shadow-2xl overflow-hidden flex flex-col items-center text-center"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative z-10 w-full space-y-6">
        <div className="space-y-3">
          <h3 className="text-2xl font-black leading-tight tracking-tighter uppercase italic truncate px-2 transition-colors text-white">
            {tournament.name}
          </h3>
        </div>

        {/* Main Center Icon */}
        <div className="flex justify-center pt-3 pb-5">
          <div className="text-primary/80 transition-all duration-500 group-hover:text-primary group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(var(--primary),0.4)]">
            <Trophy className="h-20 w-20 md:h-24 md:w-24 stroke-[1.5px]" />
          </div>
        </div>

        <div className="flex items-center justify-between w-full border-t border-white/5 py-4 min-h-[4rem]">
          <div className="flex flex-col items-start text-left gap-1 transition-opacity">
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-tight text-muted-foreground/80">
              <Calendar className="h-3 w-3 opacity-40" />
              {new Date(tournament.createdAt).toLocaleDateString()}
            </div>
          </div>
          
          <div className="flex flex-col items-end">
             <Badge variant={tournament.status === 'finished' ? 'glow' : 'ghost'} className="px-3 py-1.5 ring-0">
               {tournament.status === 'finished' ? 'Завершено' : 'В процессе'}
             </Badge>
          </div>
        </div>

        <div className="flex gap-3 w-full">
          {/* Link styled as Button */}
          <Link 
            to={`/bracket/${tournament.id}`}
            className="flex-[4]"
          >
            <Button 
               variant="secondary"
               icon={ExternalLink}
               label="Турнирная сетка"
               className="w-full"
               hideLabelOnMobile={false} // Keeping label here as it is primary action
            />
          </Link>
          
          <Button 
            variant="destructive"
            icon={Trash2}
            className="flex-1"
            onClick={() => onDelete(tournament.id)}
          />
        </div>
      </div>
    </GlassCard>
  );
};

export default TournamentCard;

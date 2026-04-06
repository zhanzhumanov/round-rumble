import type { LucideIcon } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

interface RulesCardProps {
  title: string;
  desc: string;
  icon: LucideIcon;
}

const RulesCard: React.FC<RulesCardProps> = ({ title, desc, icon: Icon }) => {
  return (
    <GlassCard 
      className="flex gap-6 p-8 bg-white/[0.03] border border-white/5 transition-all hover:bg-white/[0.05] hover:border-primary/30"
    >
      <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <div className="space-y-2 pt-2">
        <h3 className="text-xl font-bold uppercase tracking-tight">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
      </div>
    </GlassCard>
  );
};

export default RulesCard;

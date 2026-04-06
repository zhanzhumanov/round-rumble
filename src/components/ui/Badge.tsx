import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'glow' | 'gold' | 'glass';
  className?: string;
  icon?: React.ReactNode;
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary', className, icon }) => {
  const variants = {
    primary: "bg-primary/20 text-primary border-primary/40 ring-1 ring-primary/40",
    ghost: "bg-white/5 border-white/10 text-muted-foreground",
    glow: "bg-primary/10 text-primary border-primary/20 ring-1 ring-primary/20 shadow-[0_0_15px_rgba(var(--primary),0.1)]",
    gold: "bg-yellow-500/10 text-yellow-500 border-yellow-500/30 ring-1 ring-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.15)]",
    glass: "bg-white/5 border-white/10 text-primary/40 backdrop-blur-md"
  };

  return (
    <div className={cn(
      "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border transition-all",
      variants[variant],
      className
    )}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="leading-none">{children}</span>
    </div>
  );
};

export default Badge;

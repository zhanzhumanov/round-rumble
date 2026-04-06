import { cn } from '../../utils/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hasGlow?: boolean;
  style?: React.CSSProperties;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className, hasGlow = false, style, onClick }) => {
  return (
    <div 
      className={cn(
        "relative group bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-3xl transition-all",
        hasGlow && "shadow-[0_0_30px_rgba(var(--primary),0.05)]",
        className
      )}
      style={style}
      onClick={onClick}
    >
      {hasGlow && (
        <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;

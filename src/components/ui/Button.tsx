import type { LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  label?: string;
  hideLabelOnMobile?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  icon: Icon, 
  label, 
  hideLabelOnMobile = true,
  className,
  ...props 
}) => {
  const variants = {
    primary: "bg-primary text-white hover:brightness-110 shadow-[0_0_20px_rgba(var(--primary),0.2)]",
    secondary: "bg-white/5 hover:bg-primary hover:text-white border border-white/5 hover:border-primary/30",
    destructive: "bg-white/[0.03] hover:bg-destructive/10 text-destructive/40 hover:text-destructive border border-white/5 hover:border-destructive/30",
    ghost: "bg-white/5 hover:bg-white/10 border border-white/5 text-muted-foreground hover:text-white font-black"
  };

  const sizes = {
    sm: "h-10 px-3 rounded-xl text-[10px]",
    md: "h-12 px-5 rounded-2xl text-[10px]",
    lg: "h-14 px-8 rounded-2xl text-xs"
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2.5 font-black uppercase tracking-[0.2em] transition-all active:scale-95 disabled:opacity-20 disabled:grayscale shrink-0 whitespace-nowrap overflow-hidden",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {Icon && <Icon className={cn(size === 'sm' ? "h-4 w-4" : "h-5 w-5")} />}
      {label && (
        <span className={cn(hideLabelOnMobile && "hidden lg:inline-block", "truncate")}>
          {label}
        </span>
      )}
    </button>
  );
};

export default Button;
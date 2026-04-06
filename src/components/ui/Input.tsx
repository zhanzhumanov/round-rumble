import type { LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  icon?: LucideIcon;
  multiline?: boolean;
}

const Input: React.FC<InputProps> = ({ 
  label, 
  icon: Icon, 
  multiline = false, 
  className, 
  ...props 
}) => {
  const baseClasses = cn(
    "w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 transition-all outline-none",
    "hover:bg-white/[0.05] hover:border-white/20",
    "focus:border-primary/50 focus:ring-4 focus:ring-primary/10 focus:bg-white/[0.06]",
    "text-lg font-medium text-white placeholder:text-white/20 shadow-inner",
    Icon && "pl-14",
    className
  );

  return (
    <div className="space-y-3 w-full group/input">
      {label && (
        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60 px-1 group-focus-within/input:text-primary transition-colors">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/20 group-focus-within/input:text-primary group-hover/input:text-white/40 transition-colors" />
        )}
        {multiline ? (
          <textarea
            className={cn(baseClasses, "py-5 min-h-[140px] resize-none")}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            className={cn(baseClasses, "h-16")}
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
      </div>
    </div>
  );
};

export default Input;
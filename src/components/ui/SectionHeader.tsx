import type { LucideIcon } from 'lucide-react';
import Badge from './Badge';
import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  count?: number;
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  icon: Icon, 
  title, 
  count, 
  className 
}) => {
  return (
    <div className={cn("flex items-center gap-3 px-1", className)}>
      <Icon className="h-5 w-5 text-primary shrink-0" />
      <h2 className="text-xl font-bold tracking-tight text-white uppercase sm:normal-case">
        {title}
      </h2>
      {count !== undefined && (
        <Badge variant="primary" className="px-2.5 py-0.5 h-auto min-w-[2rem] justify-center">
          {count}
        </Badge>
      )}
    </div>
  );
};

export default SectionHeader;

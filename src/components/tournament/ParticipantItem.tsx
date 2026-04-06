import React from 'react';
import { Trash2, Edit2 } from 'lucide-react';
import type { Participant } from '../../types/tournament';
import Button from '../ui/Button';

interface ParticipantItemProps {
  participant: Participant;
  index: number;
  onEdit: (p: Participant) => void;
  onRemove: (id: string) => void;
}

const ParticipantItem: React.FC<ParticipantItemProps> = ({ 
  participant, 
  index, 
  onEdit, 
  onRemove 
}) => {
  return (
    <div
      className="group flex items-center justify-between w-full bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 p-4 md:p-5 rounded-2xl transition-all animate-in slide-in-from-right-4 duration-300 overflow-hidden relative"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <span className="font-black text-primary/60 w-12 h-12 flex items-center justify-center flex-shrink-0">
          {participant.seed ?? (index + 1)}
        </span>
        <div className="space-y-0.5 min-w-0 overflow-hidden">
          <div className="font-bold text-lg leading-tight text-white truncate">{participant.name}</div>
          {participant.description && (
            <p className="text-xs text-muted-foreground italic opacity-80 line-clamp-2">
              {participant.description}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1 md:opacity-0 md:group-hover:opacity-100 transition-opacity shrink-0 ml-2 md:ml-4 md:pointer-events-none md:group-hover:pointer-events-auto">
        <Button 
           variant="ghost"
           size="sm"
           icon={Edit2}
           onClick={() => onEdit(participant)}
           className="w-10 px-0 h-10 hover:bg-primary/20 hover:text-primary"
           title="Изменить"
        />
        <Button 
           variant="destructive"
           size="sm"
           icon={Trash2}
           onClick={() => onRemove(participant.id)}
           className="w-10 px-0 h-10"
           title="Удалить"
        />
      </div>
    </div>
  );
};

export default ParticipantItem;

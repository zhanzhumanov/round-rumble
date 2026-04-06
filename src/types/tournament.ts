export interface Participant {
  id: string;
  name: string;
  description?: string;
  seed?: number;
}

export interface Match {
  id: string;
  round: number; // 0, 1, 2...
  position: number; // Позиция в раунде (сверху вниз)
  participants: [Participant | null, Participant | null];
  scores: [number | null, number | null];
  winnerId: string | null;
  nextMatchId: string | null; // Ссылка на следующий матч
}

export interface Tournament {
  id: string;
  name: string;
  participants: Participant[];
  matches: Match[];
  status: 'setup' | 'active' | 'finished';
  createdAt: number;
  finishedAt?: number;
}

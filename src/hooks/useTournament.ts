import { useContext } from 'react';
import { TournamentContext } from '../context/TournamentContext';

export const useTournament = () => {
  const context = useContext(TournamentContext);
  if (!context) throw new Error("useTournament должен использоваться внутри TournamentProvider");
  return context;
};

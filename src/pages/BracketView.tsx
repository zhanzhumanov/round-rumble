import { useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTournament } from '../hooks/useTournament';
import { LayoutGrid, Calendar, Award, Play } from 'lucide-react';
import { cn } from '../utils/cn';

import Badge from '../components/ui/Badge';
import MatchCard from '../components/tournament/MatchCard';
import ChampionCard from '../components/tournament/ChampionCard';
import Button from '../components/ui/Button';
import type { Match } from '../types/tournament';
import { useBracketScroll } from '../hooks/useBracketScroll';

const BracketView: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { activeTournament, loadTournament, updateMatchScore, simulateNextMatches } = useTournament();
  
  const {
    gridContainerRef,
    syncScrollBarRef,
    gridContentRef,
    gridWidth,
    handleSyncScroll,
    handleGridScroll
  } = useBracketScroll(activeTournament?.id);

  useEffect(() => {
    if (id) loadTournament(id);
  }, [id, loadTournament]);

  const rounds = useMemo(() => {
    if (!activeTournament) return [];
    const r: Match[][] = [];
    activeTournament.matches.forEach(m => {
      if (!r[m.round]) r[m.round] = [];
      r[m.round].push(m);
    });
    return r;
  }, [activeTournament]);

  const currentRoundIdx = useMemo(() => {
    if (!rounds.length) return -1;
    return rounds.findIndex(mSet => mSet.some(m => 
      m.participants.some(p => p !== null) && !m.winnerId
    ));
  }, [rounds]);

  const isFinished = activeTournament?.status === 'finished' || currentRoundIdx === -1;
  const isStarted = activeTournament?.matches.some(m => m.winnerId || m.scores.some(s => s !== null && s > 0));

  if (!activeTournament) return <div className="p-24 text-center text-primary animate-pulse font-black uppercase italic text-2xl">Загрузка...</div>;

  const handleMainAction = async () => {
    if (isFinished) {
      navigate('/hall-of-fame');
      return;
    }
    const currentMatches = rounds[currentRoundIdx] || [];
    const walkovers = currentMatches.filter(m => 
      m.participants.filter(p => p !== null).length === 1 && !m.winnerId
    );
    if (walkovers.length > 0) {
      for (const m of walkovers) {
        const winner = m.participants.find(p => p !== null);
        if (winner) await updateMatchScore(activeTournament.id, m.id, [1, 0]);
      }
    }
    simulateNextMatches(activeTournament.id);
  };

  const getButtonText = () => {
    if (isFinished) return "В Зал Славы";
    if (!isStarted) return "Начать Раунд";
    return "Следующий Раунд";
  };

  const finalMatch = rounds[rounds.length - 1]?.[0];
  const winner = (isFinished && finalMatch?.winnerId) 
    ? activeTournament.participants.find(p => p.id === finalMatch.winnerId) 
    : null;

  return (
    <div className="relative min-h-screen flex flex-col text-foreground bracket-page">
      <header className="relative pt-24 pb-16 px-6 md:px-10 flex flex-col items-center text-center overflow-hidden">
        <div className="z-10 flex flex-col items-center gap-4 w-full">
          <Badge icon={<LayoutGrid className="h-4 w-4" />} variant="glow">
            Турнирная сетка
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase text-white leading-[0.85]">
            {activeTournament.name}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl font-medium tracking-tight opacity-80">
            Место, где рождаются легенды. {activeTournament.participants.length} участников сошлись в битве за право вписать своё имя в историю.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white/40">
              <Calendar className="h-4 w-4 text-primary" /> {new Date().toLocaleDateString()}
            </div>
            <Badge variant="ghost">
              {isFinished ? "Завершен" : (currentRoundIdx === -1 ? "Финал" : `Раунд ${currentRoundIdx + 1}`)}
            </Badge>
          </div>
          <div className="mt-8">
            <Button 
               size="lg"
               icon={isFinished ? Award : Play}
               label={getButtonText()}
               onClick={handleMainAction}
               hideLabelOnMobile={false}
               className="px-12"
            />
          </div>
        </div>
      </header>

      <div className="sticky top-18 z-[100] flex flex-col bg-[#050505]/80 backdrop-blur-md border-t border-white/5 shrink-0">
        <div ref={syncScrollBarRef} onScroll={handleSyncScroll} className="overflow-x-auto overflow-y-hidden h-3 force-scrollbar">
          <div style={{ width: `${gridWidth || 2000}px`, height: '1px' }} />
        </div>
      </div>

      <div ref={gridContainerRef} onScroll={handleGridScroll} className="overflow-x-auto overflow-y-hidden force-scrollbar flex-grow">
        <div ref={gridContentRef} className="flex flex-col items-center gap-16 min-w-max px-32 pt-20 pb-10 relative">
          {rounds.map((roundMatches, roundIdx) => {
            const isFinalRound = roundIdx === rounds.length - 1;
            return (
              <div key={roundIdx} className="w-full flex flex-col items-center gap-14 relative">
                <Badge 
                  variant="glass" 
                  className={cn("mx-auto z-20 transition-all", isFinalRound && "mt-4 transform translate-y-2 opacity-100")}
                >
                  {isFinalRound ? "Финал" : roundIdx === rounds.length - 2 ? "Полуфиналы" : `Раунд ${roundIdx + 1}`}
                </Badge>

                <div className="flex justify-center gap-24">
                  {roundMatches.sort((a, b) => a.position - b.position).map((match) => (
                    <MatchCard
                      key={match.id}
                      match={match}
                      tournamentId={activeTournament.id}
                      onScoreUpdate={updateMatchScore}
                      isLocked={roundIdx < currentRoundIdx || isFinished}
                    />
                  ))}
                </div>
              </div>
            );
          })}

          {isFinished && winner && (
            <ChampionCard winner={winner} />
          )}
        </div>
      </div>
    </div>
  );
};

export default BracketView;

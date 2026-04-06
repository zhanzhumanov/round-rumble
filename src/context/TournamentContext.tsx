import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { Tournament, Participant } from '../types/tournament';
import { generateInitialBracket, promoteWinner } from '../utils/bracketLogic';

/**
 * Тип контекста для управления турнирами
 * 
 * Хранит список всех турниров и активный турнир,
 * предоставляет методы для создания, обновления и удаления
 */
interface TournamentContextType {
  tournaments: Tournament[];
  activeTournament: Tournament | null;
  createTournament: (name: string, participants: Participant[]) => string;
  updateMatchScore: (tournamentId: string, matchId: string, scores: [number, number]) => void;
  loadTournament: (id: string) => void;
  deleteTournament: (id: string) => void;
  simulateNextMatches: (tournamentId: string) => void;
}

const TournamentContext = createContext<TournamentContextType | undefined>(undefined);

export { TournamentContext };

/**
 * Провайдер контекста турниров
 * 
 * Отвечает за:
 * - Хранение данных в localStorage
 * - Создание турнирной сетки
 * - Обновление счёта и продвижение победителей
 * - Симуляцию матчей
 */
export const TournamentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tournaments, setTournaments] = useState<Tournament[]>(() => {
    const saved = localStorage.getItem('round_rumble_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });
  const [activeTournament, setActiveTournament] = useState<Tournament | null>(null);

  // Сохраняем изменения в localStorage
  useEffect(() => {
    if (tournaments.length > 0) {
      localStorage.setItem('round_rumble_data', JSON.stringify(tournaments));
    }
  }, [tournaments]);

  /**
   * Создаёт новый турнир с готовой сеткой
   */
  const createTournament = (name: string, participants: Participant[]) => {
    const newTournament = generateInitialBracket(name, participants);
    setTournaments(prev => [...prev, newTournament]);
    setActiveTournament(newTournament);
    return newTournament.id;
  };

  /**
   * Загружает турнир как активный по ID
   */
  const loadTournament = useCallback((id: string) => {
    const t = tournaments.find(curr => curr.id === id);
    if (t) setActiveTournament(t);
  }, [tournaments]);

  /**
   * Удаляет турнир и сбрасывает активный, если он был удалён
   */
  const deleteTournament = (id: string) => {
    setTournaments(prev => prev.filter(t => t.id !== id));
    if (activeTournament?.id === id) setActiveTournament(null);
  };

  /**
   * Обновляет счёт матча и определяет победителя
   * 
   * Алгоритм:
   * 1. Находим матч и обновляем счёт
   * 2. Определяем победителя по счёту
   * 3. Продвигаем победителя в следующий раунд
   * 4. Проверяем, не завершился ли турнир
   */
  const updateMatchScore = (tournamentId: string, matchId: string, scores: [number, number]) => {
    setTournaments(prev => prev.map(t => {
      if (t.id !== tournamentId) return t;

      // Обновляем счёт и определяем победителя
      let updatedMatches = t.matches.map(m => {
        if (m.id !== matchId) return m;

        const [s1, s2] = scores;
        let winnerId: string | null = null;
        if (s1 > s2) winnerId = m.participants[0]?.id || null;
        else if (s2 > s1) winnerId = m.participants[1]?.id || null;

        return { ...m, scores, winnerId };
      });

      // Продвигаем победителя в следующий раунд
      const currentMatch = updatedMatches.find(m => m.id === matchId);
      if (currentMatch?.winnerId) {
        updatedMatches = promoteWinner(currentMatch, updatedMatches);
      }

      // Проверяем, завершился ли турнир (победитель в финальном матче)
      const finalRound = Math.max(...updatedMatches.map(m => m.round));
      const finalMatch = updatedMatches.find(m => m.round === finalRound);
      const isFinished = finalMatch?.winnerId !== null;

      const updatedTournament: Tournament = {
        ...t,
        matches: updatedMatches,
        status: isFinished ? 'finished' : 'active',
        finishedAt: isFinished ? Date.now() : t.finishedAt
      };

      if (activeTournament?.id === tournamentId) setActiveTournament(updatedTournament);

      return updatedTournament;
    }));
  };

  /**
   * Симулирует матчи только текущего раунда со случайным счётом
   * 
   * Находит первый незавершённый раунд и симулирует только его матчи.
   * Один клик = один раунд.
   */
  const simulateNextMatches = (tournamentId: string) => {
    setTournaments(prev => prev.map(t => {
      if (t.id !== tournamentId || t.status === 'finished') return t;

      let updatedMatches = [...t.matches];

      // Находим текущий раунд (первый раунд с готовыми к симуляции матчами)
      const pendingMatches = updatedMatches.filter(m =>
        m.participants[0] && m.participants[1] && !m.winnerId
      );

      if (pendingMatches.length === 0) return t;

      // Берём только матчи текущего (минимального) раунда
      const currentRound = Math.min(...pendingMatches.map(m => m.round));
      const currentRoundMatches = pendingMatches.filter(m => m.round === currentRound);

      // Симулируем каждый матч текущего раунда
      currentRoundMatches.forEach(m => {
        const s1 = Math.floor(Math.random() * 5) + 1;
        const s2 = Math.floor(Math.random() * 5);
        const scores: [number, number] = [s1, s1 === s2 ? s2 + 1 : s2];

        let winnerId: string | null = null;
        if (scores[0] > scores[1]) winnerId = m.participants[0]?.id || null;
        else winnerId = m.participants[1]?.id || null;

        const matchIdx = updatedMatches.findIndex(um => um.id === m.id);
        const updatedMatch = { ...m, scores, winnerId };
        updatedMatches[matchIdx] = updatedMatch;

        updatedMatches = promoteWinner(updatedMatch, updatedMatches);
      });

      // Проверяем завершение турнира
      const finalRound = Math.max(...updatedMatches.map(m => m.round));
      const finalMatch = updatedMatches.find(m => m.round === finalRound);
      const isFinished = finalMatch?.winnerId !== null;

      const updatedTournament: Tournament = {
        ...t,
        matches: updatedMatches,
        status: isFinished ? 'finished' : 'active',
        finishedAt: isFinished ? Date.now() : t.finishedAt
      };

      if (activeTournament?.id === tournamentId) setActiveTournament(updatedTournament);
      return updatedTournament;
    }));
  };

  return (
    <TournamentContext.Provider value={{
      tournaments,
      activeTournament,
      createTournament,
      updateMatchScore,
      loadTournament,
      deleteTournament,
      simulateNextMatches
    }}>
      {children}
    </TournamentContext.Provider>
  );
};

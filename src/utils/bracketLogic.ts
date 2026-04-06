import type { Participant, Match, Tournament } from '../types/tournament';
import { v4 as uuidv4 } from 'uuid';

/**
 * Распределяет участников по сетке с учётом seed
 * 
 * Классический подход: сильные участники (низкий seed) 
 * встречаются только в поздних раундах.
 * Seed 1 vs Seed N, Seed 2 vs Seed N-1 и т.д.
 */
const seedParticipants = (participants: Participant[]): Participant[] => {
  // Если seed не назначен — используем порядок добавления
  const withSeed = participants.map((p, i) => ({
    ...p,
    seed: p.seed ?? (i + 1)
  }));

  // Сортируем по seed
  withSeed.sort((a, b) => a.seed! - b.seed!);

  // Распределяем: 1 vs N, 2 vs N-1, и т.д.
  const seeded: Participant[] = [];
  let left = 0;
  let right = withSeed.length - 1;

  while (left <= right) {
    if (left === right) {
      seeded.push(withSeed[left]);
    } else {
      seeded.push(withSeed[left]);
      seeded.push(withSeed[right]);
    }
    left++;
    right--;
  }

  return seeded;
};

/**
 * Генерирует турнирную сетку с нуля
 *
 * Алгоритм:
 * 1. Определяем количество раундов (ближайшая степень двойки)
 * 2. Создаём пустые матчи для каждого раунда
 * 3. Связываем матчи между собой через nextMatchId
 * 4. Расставляем участников в первый раунд с учётом seed
 * 5. Автоматически обрабатываем байи (пропуски)
 */
export const generateInitialBracket = (
  name: string,
  participants: Participant[]
): Tournament => {
  // Распределяем участников по seed
  const seededParticipants = seedParticipants(participants);
  const numParticipants = seededParticipants.length;

  // Шаг 1: Находим ближайшую степень двойки (например, 5 участников → 8 слотов → 3 раунда)
  const powerOfTwo = Math.ceil(Math.log2(numParticipants));
  const numMatchesInFirstRound = Math.pow(2, powerOfTwo - 1);
  const totalSlots = Math.pow(2, powerOfTwo);

  const tournamentId = uuidv4();

  // Шаг 2: Создаём пустые матчи для каждого раунда
  const rounds = powerOfTwo;
  const allMatches: Match[][] = [];

  let matchesInCurrentRound = numMatchesInFirstRound;

  for (let round = 0; round < rounds; round++) {
    const currentRoundMatches: Match[] = [];

    // Создаём все матчи текущего раунда
    for (let pos = 0; pos < matchesInCurrentRound; pos++) {
      currentRoundMatches.push({
        id: `match-${round}-${pos}-${uuidv4().slice(0, 8)}`,
        round,
        position: pos,
        participants: [null, null],
        scores: [null, null],
        winnerId: null,
        nextMatchId: null,
      });
    }

    // Шаг 3: Связываем матчи предыдущего раунда с текущим
    // Каждый матч текущего раунда принимает двух победителей из предыдущего
    if (round > 0) {
      const previousRound = allMatches[round - 1];
      previousRound.forEach((m, idx) => {
        const nextMatchIdx = Math.floor(idx / 2);
        previousRound[idx] = { ...m, nextMatchId: currentRoundMatches[nextMatchIdx].id };
      });
    }

    allMatches.push(currentRoundMatches);
    matchesInCurrentRound = matchesInCurrentRound / 2;
  }

  // Шаг 4: Расставляем участников в первый раунд с учётом seed
  const firstRoundMatches = allMatches[0];

  for (let i = 0; i < totalSlots; i += 2) {
    const matchIdx = i / 2;
    const match = firstRoundMatches[matchIdx];

    const p1 = seededParticipants[i] || null;
    const p2 = seededParticipants[i + 1] || null;

    let updatedMatch = { ...match, participants: [p1, p2] as [Participant | null, Participant | null] };

    // Шаг 5: Обрабатываем байи — если один из слотов пуст, второй проходит автоматически
    if (p1 && !p2) {
      updatedMatch = { ...updatedMatch, winnerId: p1.id, scores: [0, 0] as [number, number] };
      allMatches[0][matchIdx] = updatedMatch;
      allMatches[1] = promoteWinner(updatedMatch, allMatches[1]);
    } else if (!p1 && p2) {
      updatedMatch = { ...updatedMatch, winnerId: p2.id, scores: [0, 0] as [number, number] };
      allMatches[0][matchIdx] = updatedMatch;
      allMatches[1] = promoteWinner(updatedMatch, allMatches[1]);
    } else {
      allMatches[0][matchIdx] = updatedMatch;
    }
  }

  // Убеждаемся, что все матчи первого раунда имеют ссылки на второй
  if (allMatches.length > 1) {
    allMatches[0].forEach((m, idx) => {
      const nextMatchIdx = Math.floor(idx / 2);
      if (allMatches[1][nextMatchIdx] && !m.nextMatchId) {
        allMatches[0][idx] = { ...m, nextMatchId: allMatches[1][nextMatchIdx].id };
      }
    });
  }

  // Объединяем все раунды в один плоский массив
  const matches = allMatches.flat();

  return {
    id: tournamentId,
    name,
    participants: seededParticipants,
    matches,
    status: 'active',
    createdAt: Date.now(),
  };
};

/**
 * Продвигает победителя матча в следующий раунд
 * 
 * Находит матч, указанный в nextMatchId, и помещает победителя
 * в нужный слот (чётный position → слот 0, нечётный → слот 1)
 */
export const promoteWinner = (
  currentMatch: Match,
  allMatches: Match[]
): Match[] => {
  if (!currentMatch.winnerId || !currentMatch.nextMatchId) return allMatches;

  return allMatches.map(m => {
    if (m.id !== currentMatch.nextMatchId) return m;

    const slotIndex = currentMatch.position % 2;
    const participant = currentMatch.participants.find(p => p?.id === currentMatch.winnerId);

    if (participant) {
      const newParticipants: [Participant | null, Participant | null] = [...m.participants];
      newParticipants[slotIndex] = participant;
      return { ...m, participants: newParticipants };
    }
    return m;
  });
};
import { useEffect, useState, useRef, useCallback } from 'react';

export const useBracketScroll = (activeTournamentId?: string) => {
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const syncScrollBarRef = useRef<HTMLDivElement>(null);
  const gridContentRef = useRef<HTMLDivElement>(null);
  const [gridWidth, setGridWidth] = useState(0);

  // Update grid width using ResizeObserver
  useEffect(() => {
    const updateWidth = () => {
      if (gridContentRef.current) {
        const width = gridContentRef.current.scrollWidth;
        if (width > 300) {
          setGridWidth(width);
        }
      }
    };

    updateWidth();

    const observer = new ResizeObserver(() => {
      updateWidth();
    });

    if (gridContentRef.current) {
      observer.observe(gridContentRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [activeTournamentId]);

  // Sync scrollbar handlers
  const handleSyncScroll = useCallback(() => {
    if (gridContainerRef.current && syncScrollBarRef.current) {
      gridContainerRef.current.scrollLeft = syncScrollBarRef.current.scrollLeft;
    }
  }, []);

  const handleGridScroll = useCallback(() => {
    if (gridContainerRef.current && syncScrollBarRef.current) {
      syncScrollBarRef.current.scrollLeft = gridContainerRef.current.scrollLeft;
    }
  }, []);

  // Auto-center the bracket on initial load
  useEffect(() => {
    const g = gridContainerRef.current;
    if (!activeTournamentId || !g || gridWidth < 400) return;

    const center = (g.scrollWidth - g.clientWidth) / 2;
    g.scrollLeft = center;

    if (syncScrollBarRef.current) {
      syncScrollBarRef.current.scrollLeft = center;
    }
  }, [activeTournamentId, gridWidth]);

  return {
    gridContainerRef,
    syncScrollBarRef,
    gridContentRef,
    gridWidth,
    handleSyncScroll,
    handleGridScroll
  };
};
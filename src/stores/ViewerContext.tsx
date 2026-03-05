import createContextHook from '@nkzw/create-context-hook';
import { useState, useCallback } from 'react';
import type { Moment } from '../types';

export const [ViewerContext, useViewer] = createContextHook(() => {
  const [selectedMoment, setSelectedMoment] = useState<Moment | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isViewerOpen, setIsViewerOpen] = useState<boolean>(false);

  const openViewer = useCallback((moment: Moment, index: number = 0) => {
    console.log('[Viewer] Opening viewer for moment:', moment.id, 'at index:', index);
    setSelectedMoment(moment);
    setCurrentIndex(index);
    setIsViewerOpen(true);
  }, []);

  const closeViewer = useCallback(() => {
    console.log('[Viewer] Closing viewer');
    setIsViewerOpen(false);
    setTimeout(() => {
      setSelectedMoment(null);
      setCurrentIndex(0);
    }, 300);
  }, []);

  const goToNext = useCallback(() => {
    console.log('[Viewer] Going to next moment');
    setCurrentIndex(prev => prev + 1);
  }, []);

  const goToPrevious = useCallback(() => {
    console.log('[Viewer] Going to previous moment');
    setCurrentIndex(prev => Math.max(0, prev - 1));
  }, []);

  return {
    selectedMoment,
    currentIndex,
    isViewerOpen,
    openViewer,
    closeViewer,
    goToNext,
    goToPrevious,
    setCurrentIndex,
  };
});

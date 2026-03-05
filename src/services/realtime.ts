import { useEffect, useCallback } from 'react';
import type { RealtimeEvent } from '../types';
import { useMoments } from '../stores/MomentsContext';

export function useRealtimeSync() {
  const { addMoment, deleteMoment } = useMoments();

  const handleRealtimeEvent = useCallback((event: RealtimeEvent) => {
    console.log('[Realtime] Received event:', event.type);
    
    switch (event.type) {
      case 'moment:new':
        addMoment(event.payload);
        break;
      case 'moment:deleted':
        deleteMoment(event.payload.momentId);
        break;
      case 'reaction:added':
        console.log('[Realtime] Reaction added to moment:', event.payload.momentId);
        break;
      case 'reply:added':
        console.log('[Realtime] Reply added to moment:', event.payload.momentId);
        break;
    }
  }, [addMoment, deleteMoment]);

  useEffect(() => {
    console.log('[Realtime] Connecting to realtime service...');
    
    return () => {
      console.log('[Realtime] Disconnecting from realtime service...');
    };
  }, []);

  return {
    handleRealtimeEvent,
  };
}

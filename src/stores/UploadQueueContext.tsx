import createContextHook from '@nkzw/create-context-hook';
import { useState, useCallback } from 'react';
import type { UploadQueueItem } from '../types';

export const [UploadQueueContext, useUploadQueue] = createContextHook(() => {
  const [queue, setQueue] = useState<UploadQueueItem[]>([]);

  const addToQueue = useCallback((item: Omit<UploadQueueItem, 'id' | 'createdAt'>) => {
    const queueItem: UploadQueueItem = {
      ...item,
      id: `upload-${Date.now()}`,
      createdAt: new Date(),
    };
    
    console.log('[UploadQueue] Adding item to queue:', queueItem.id);
    setQueue(prev => [...prev, queueItem]);
    
    simulateUpload(queueItem.id);
    
    return queueItem.id;
  }, []);

  const simulateUpload = async (itemId: string) => {
    console.log('[UploadQueue] Starting upload:', itemId);
    
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      
      setQueue(prev => prev.map(item => 
        item.id === itemId 
          ? { ...item, progress }
          : item
      ));
    }
    
    const shouldFail = Math.random() < 0.1;
    
    setQueue(prev => prev.map(item => 
      item.id === itemId 
        ? { 
            ...item, 
            status: shouldFail ? 'failed' : 'done',
            progress: 100,
            error: shouldFail ? 'Upload failed. Please try again.' : undefined
          }
        : item
    ));
    
    console.log('[UploadQueue] Upload finished:', itemId, shouldFail ? 'FAILED' : 'SUCCESS');
  };

  const retryUpload = useCallback((itemId: string) => {
    console.log('[UploadQueue] Retrying upload:', itemId);
    setQueue(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, status: 'uploading', progress: 0, error: undefined }
        : item
    ));
    simulateUpload(itemId);
  }, []);

  const removeFromQueue = useCallback((itemId: string) => {
    console.log('[UploadQueue] Removing from queue:', itemId);
    setQueue(prev => prev.filter(item => item.id !== itemId));
  }, []);

  const clearCompleted = useCallback(() => {
    console.log('[UploadQueue] Clearing completed uploads');
    setQueue(prev => prev.filter(item => item.status !== 'done'));
  }, []);

  return {
    queue,
    addToQueue,
    retryUpload,
    removeFromQueue,
    clearCompleted,
  };
});

import { useEffect } from 'react';
import { useUploadQueue } from '../stores/UploadQueueContext';

export function useMockUploads() {
  const { addToQueue } = useUploadQueue();

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        addToQueue({
          localUri: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800&q=80',
          caption: 'New moment',
          isPrivate: Math.random() > 0.5,
          status: 'uploading',
          progress: 0,
        });
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [addToQueue]);
}

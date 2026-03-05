import createContextHook from '@nkzw/create-context-hook';
import { useState, useCallback, useMemo } from 'react';
import type { Moment, FriendFilter, UserProfile } from '../types';

const MOCK_FRIENDS: UserProfile[] = [
  { id: 'user-2', username: 'alex', displayName: 'Alex', avatarUrl: 'https://i.pravatar.cc/150?u=alex' },
  { id: 'user-3', username: 'jordan', displayName: 'Jordan', avatarUrl: 'https://i.pravatar.cc/150?u=jordan' },
  { id: 'user-4', username: 'sam', displayName: 'Sam', avatarUrl: 'https://i.pravatar.cc/150?u=sam' },
  { id: 'user-5', username: 'taylor', displayName: 'Taylor', avatarUrl: 'https://i.pravatar.cc/150?u=taylor' },
];

const MOCK_MOMENTS: Moment[] = [
  {
    id: 'moment-1',
    userId: 'user-2',
    user: MOCK_FRIENDS[0],
    media: {
      id: 'media-1',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800&q=80',
      thumbnailUrl: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=200&q=80',
      width: 1080,
      height: 1920,
    },
    caption: 'Beautiful sunset today 🌅',
    isPrivate: false,
    reactions: [],
    replies: [],
    viewCount: 12,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 'moment-2',
    userId: 'user-3',
    user: MOCK_FRIENDS[1],
    media: {
      id: 'media-2',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=800&q=80',
      thumbnailUrl: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=200&q=80',
      width: 1080,
      height: 1920,
    },
    caption: 'Coffee time ☕️',
    isPrivate: true,
    reactions: [],
    replies: [],
    viewCount: 5,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: 'moment-3',
    userId: 'user-4',
    user: MOCK_FRIENDS[2],
    media: {
      id: 'media-3',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1682687221038-404cb8830901?w=800&q=80',
      thumbnailUrl: 'https://images.unsplash.com/photo-1682687221038-404cb8830901?w=200&q=80',
      width: 1080,
      height: 1920,
    },
    isPrivate: false,
    reactions: [],
    replies: [],
    viewCount: 23,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
  },
  {
    id: 'moment-4',
    userId: 'user-5',
    user: MOCK_FRIENDS[3],
    media: {
      id: 'media-4',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1682687220795-796d3f6f7000?w=800&q=80',
      thumbnailUrl: 'https://images.unsplash.com/photo-1682687220795-796d3f6f7000?w=200&q=80',
      width: 1080,
      height: 1920,
    },
    caption: 'New kicks 👟',
    isPrivate: false,
    reactions: [],
    replies: [],
    viewCount: 34,
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
  },
];

export const [MomentsContext, useMoments] = createContextHook(() => {
  const [moments, setMoments] = useState<Moment[]>(MOCK_MOMENTS);
  const [selectedFilter, setSelectedFilter] = useState<FriendFilter>('everyone');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const filteredMoments = useMemo(() => {
    if (selectedFilter === 'everyone') {
      return moments;
    }
    if (selectedFilter === 'you') {
      return moments.filter(m => m.user.isCurrentUser);
    }
    return moments.filter(m => m.userId === selectedFilter);
  }, [moments, selectedFilter]);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;
    
    console.log('[Moments] Loading more moments...');
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsLoading(false);
    setHasMore(false);
  }, [isLoading, hasMore]);

  const addMoment = useCallback((moment: Moment) => {
    console.log('[Moments] Adding new moment:', moment.id);
    setMoments(prev => [moment, ...prev]);
  }, []);

  const deleteMoment = useCallback((momentId: string) => {
    console.log('[Moments] Deleting moment:', momentId);
    setMoments(prev => prev.filter(m => m.id !== momentId));
  }, []);

  return {
    moments: filteredMoments,
    allMoments: moments,
    selectedFilter,
    setSelectedFilter,
    isLoading,
    hasMore,
    loadMore,
    addMoment,
    deleteMoment,
  };
});

export function useFriendsList() {
  return MOCK_FRIENDS;
}

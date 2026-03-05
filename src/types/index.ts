export type UserProfile = {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string;
    isCurrentUser?: boolean;
  };
  
  export type MomentMedia = {
    id: string;
    type: 'image' | 'video';
    url: string;
    thumbnailUrl?: string;
    width: number;
    height: number;
    duration?: number;
  };
  
  export type MomentReaction = {
    id: string;
    userId: string;
    emoji: string;
    intensity?: number;
    timestamp: Date;
  };
  
  export type MomentReply = {
    id: string;
    userId: string;
    user: UserProfile;
    text: string;
    timestamp: Date;
  };
  
  export type Moment = {
    id: string;
    userId: string;
    user: UserProfile;
    media: MomentMedia;
    caption?: string;
    isPrivate: boolean;
    reactions: MomentReaction[];
    replies: MomentReply[];
    viewCount: number;
    createdAt: Date;
  };
  
  export type UploadStatus = 'uploading' | 'done' | 'failed';
  
  export type UploadQueueItem = {
    id: string;
    localUri: string;
    thumbnailUri?: string;
    caption?: string;
    isPrivate: boolean;
    status: UploadStatus;
    progress: number;
    error?: string;
    createdAt: Date;
  };
  
  export type FriendFilter = 'everyone' | 'you' | string;
  
  export type RealtimeEvent = 
    | { type: 'moment:new'; payload: Moment }
    | { type: 'moment:deleted'; payload: { momentId: string } }
    | { type: 'reaction:added'; payload: { momentId: string; reaction: MomentReaction } }
    | { type: 'reply:added'; payload: { momentId: string; reply: MomentReply } };
import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useEffect, useState } from 'react';
import type { UserProfile } from '../types';

const MOCK_USER: UserProfile = {
  id: 'user-1',
  username: 'you',
  displayName: 'You',
  avatarUrl: 'https://i.pravatar.cc/150?u=user1',
  isCurrentUser: true,
};

export const [AuthContext, useAuth] = createContextHook(() => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    loadAuthState();
  }, []);

  const loadAuthState = async () => {
    try {
      const stored = await AsyncStorage.getItem('auth:user');
      if (stored) {
        const userData = JSON.parse(stored);
        setUser(userData);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('[Auth] Failed to load auth state:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (username: string, password: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const userData = { ...MOCK_USER, username, displayName: username };
      await AsyncStorage.setItem('auth:user', JSON.stringify(userData));
      setUser(userData);
      setIsAuthenticated(true);
      console.log('[Auth] Sign in successful:', username);
    } catch (error) {
      console.error('[Auth] Sign in failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (username: string, displayName: string, password: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const userData = { ...MOCK_USER, username, displayName };
      await AsyncStorage.setItem('auth:user', JSON.stringify(userData));
      setUser(userData);
      setIsAuthenticated(true);
      console.log('[Auth] Sign up successful:', username);
    } catch (error) {
      console.error('[Auth] Sign up failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await AsyncStorage.removeItem('auth:user');
      setUser(null);
      setIsAuthenticated(false);
      console.log('[Auth] Sign out successful');
    } catch (error) {
      console.error('[Auth] Sign out failed:', error);
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    signIn,
    signUp,
    signOut,
  };
});

import useAuthStore from '@/features/auth/auth';
import { supabase } from '@/services/supabase';
import { useCallback, useEffect, useState } from 'react';
import { useRealtimeUserTable } from './useRealtimeManager';

interface UserProfile {
  id: string;
  full_name: string | null;
  language_preference: string | null;
  created_at: string;
  updated_at: string;
}

export const useProfileData = () => {
  const { user, setUser } = useAuthStore();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch user profile
  const fetchProfile = useCallback(async (): Promise<UserProfile | null> => {
    if (!user?.id) return null;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      return data;
    } catch (err: any) {
      console.error('Error fetching profile:', err);
      throw err;
    }
  }, [user?.id]);

  // Load profile data
  const loadProfile = useCallback(async () => {
    if (!user?.id) {
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const profileData = await fetchProfile();
      setProfile(profileData);
    } catch (err: any) {
      setError(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  }, [user?.id, fetchProfile]);

  // Update profile
  const updateProfile = useCallback(async (updates: Partial<Pick<UserProfile, 'full_name' | 'language_preference'>>) => {
    if (!user?.id) throw new Error('User not authenticated');

    try {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .single();

      if (error) throw error;

      // Update local state optimistically
      setProfile(prev => prev ? { ...prev, ...data } : data);
      
      return data;
    } catch (err: any) {
      console.error('Error updating profile:', err);
      throw err;
    }
  }, [user?.id]);

  // Load data on mount and when user changes
  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  // 🔥 REALTIME: Live profile updates
  useRealtimeUserTable('profiles', useCallback((payload) => {
    console.log('🔥 Realtime profile update:', payload);
    
    const { eventType, new: newRecord } = payload;
    
    if (eventType === 'UPDATE' && newRecord) {
      const updatedProfile = newRecord as UserProfile;
      setProfile(updatedProfile);
      console.log('✅ Profile updated via realtime');
      
      // Update auth store if language preference changed
      if (updatedProfile.language_preference !== profile?.language_preference) {
        console.log('🌐 Language preference changed via realtime');
      }
    }
  }, [profile?.language_preference]), {
    enabled: !!user?.id,
  });

  return {
    profile,
    loading,
    error,
    updateProfile,
    refresh: loadProfile,
    user,
  };
};

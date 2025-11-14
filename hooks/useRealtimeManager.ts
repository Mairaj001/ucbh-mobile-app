import useAuthStore from '@/features/auth/auth';
import { supabase } from '@/services/supabase';
import type { RealtimeChannel } from '@supabase/supabase-js';
import { useEffect, useRef, useState } from 'react';

interface RealtimeSubscription {
  id: string;
  table: string;
  filter?: string;
  callback: (payload: any) => void;
  channel?: RealtimeChannel;
}

interface RealtimeManagerState {
  isConnected: boolean;
  activeSubscriptions: number;
  connectionStatus: 'connecting' | 'connected' | 'disconnected' | 'error';
  lastHeartbeat: Date | null;
}

export const useRealtimeManager = () => {
  const { user } = useAuthStore();
  const [state, setState] = useState<RealtimeManagerState>({
    isConnected: false,
    activeSubscriptions: 0,
    connectionStatus: 'disconnected',
    lastHeartbeat: null,
  });

  const subscriptionsRef = useRef<Map<string, RealtimeSubscription>>(new Map());
  const channelsRef = useRef<Map<string, RealtimeChannel>>(new Map());

  // Monitor connection status
  useEffect(() => {
    const updateConnectionStatus = () => {
      try {
        const socket = (supabase.realtime as any)?.socket;
        
        if (socket) {
          const readyState = socket.readyState;
          const isConnected = readyState === 1; // WebSocket.OPEN
          
          setState(prev => ({
            ...prev,
            isConnected,
            connectionStatus: isConnected ? 'connected' : 'connecting',
            activeSubscriptions: supabase.getChannels().length,
            lastHeartbeat: isConnected ? new Date() : prev.lastHeartbeat,
          }));
        } else {
          setState(prev => ({
            ...prev,
            isConnected: false,
            connectionStatus: 'disconnected',
            activeSubscriptions: 0,
          }));
        }
      } catch (error) {
        console.warn('Error checking realtime connection status:', error);
        setState(prev => ({
          ...prev,
          isConnected: false,
          connectionStatus: 'error',
        }));
      }
    };

    // Initial check
    updateConnectionStatus();

    // Check periodically
    const interval = setInterval(updateConnectionStatus, 3000);

    return () => clearInterval(interval);
  }, []);

  // Subscribe to table changes
  const subscribe = (
    table: string,
    callback: (payload: any) => void,
    options: {
      event?: '*' | 'INSERT' | 'UPDATE' | 'DELETE';
      filter?: string;
      schema?: string;
    } = {}
  ): string => {
    const {
      event = '*',
      filter,
      schema = 'public',
    } = options;

    const subscriptionId = `${table}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const channelId = filter ? `${table}_${filter}` : table;

    console.log(`📡 Setting up realtime subscription for ${table}${filter ? ` with filter: ${filter}` : ''}`);

    try {
      // Create or reuse channel
      let channel = channelsRef.current.get(channelId);
      
      if (!channel) {
        channel = supabase.channel(channelId);
        channelsRef.current.set(channelId, channel);
      }

      // Add subscription
      channel.on(
        'postgres_changes',
        {
          event,
          schema,
          table,
          ...(filter && { filter }),
        },
        (payload) => {
          console.log(`🔥 Realtime update for ${table}:`, payload);
          try {
            callback(payload);
          } catch (error) {
            console.error(`❌ Error in realtime callback for ${table}:`, error);
          }
        }
      );

      // Subscribe if not already subscribed
      if (channel.state !== 'joined') {
        channel.subscribe((status, err) => {
          if (status === 'SUBSCRIBED') {
            console.log(`✅ Subscribed to realtime updates for ${table}`);
          } else if (status === 'CHANNEL_ERROR') {
            console.error(`❌ Error subscribing to ${table}:`, err);
            setState(prev => ({ ...prev, connectionStatus: 'error' }));
          }
        });
      }

      // Store subscription info
      subscriptionsRef.current.set(subscriptionId, {
        id: subscriptionId,
        table,
        filter,
        callback,
        channel,
      });

      return subscriptionId;
    } catch (error) {
      console.error(`❌ Failed to create realtime subscription for ${table}:`, error);
      return '';
    }
  };

  // Unsubscribe from specific subscription
  const unsubscribe = (subscriptionId: string) => {
    const subscription = subscriptionsRef.current.get(subscriptionId);
    
    if (subscription?.channel) {
      console.log(`🔌 Unsubscribing from ${subscription.table}`);
      supabase.removeChannel(subscription.channel);
      subscriptionsRef.current.delete(subscriptionId);
      
      // Remove from channels ref if no more subscriptions use it
      const channelId = subscription.filter ? `${subscription.table}_${subscription.filter}` : subscription.table;
      channelsRef.current.delete(channelId);
    }
  };

  // Unsubscribe from all subscriptions
  const unsubscribeAll = () => {
    console.log('🔌 Unsubscribing from all realtime channels');
    
    subscriptionsRef.current.forEach((subscription) => {
      if (subscription.channel) {
        supabase.removeChannel(subscription.channel);
      }
    });
    
    subscriptionsRef.current.clear();
    channelsRef.current.clear();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      unsubscribeAll();
    };
  }, []);

  return {
    // State
    ...state,
    
    // Actions
    subscribe,
    unsubscribe,
    unsubscribeAll,
    
    // Utilities
    getActiveSubscriptions: () => Array.from(subscriptionsRef.current.values()),
  };
};

// Specialized hooks for specific use cases
export const useRealtimeTable = (
  table: string,
  callback: (payload: any) => void,
  options: {
    enabled?: boolean;
    filter?: string;
    event?: '*' | 'INSERT' | 'UPDATE' | 'DELETE';
  } = {}
) => {
  const { subscribe, unsubscribe, isConnected } = useRealtimeManager();
  const { enabled = true, filter, event = '*' } = options;
  const subscriptionIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (enabled && isConnected) {
      subscriptionIdRef.current = subscribe(table, callback, { filter, event });
    }

    return () => {
      if (subscriptionIdRef.current) {
        unsubscribe(subscriptionIdRef.current);
        subscriptionIdRef.current = null;
      }
    };
  }, [enabled, isConnected, table, filter, event, callback, subscribe, unsubscribe]);

  return { isConnected };
};

// Hook for user-specific table subscriptions
export const useRealtimeUserTable = (
  table: string,
  callback: (payload: any) => void,
  options: {
    enabled?: boolean;
    event?: '*' | 'INSERT' | 'UPDATE' | 'DELETE';
  } = {}
) => {
  const { user } = useAuthStore();
  const filter = user?.id ? `user_id=eq.${user.id}` : undefined;
  
  return useRealtimeTable(table, callback, {
    ...options,
    filter,
    enabled: options.enabled && !!user?.id,
  });
};

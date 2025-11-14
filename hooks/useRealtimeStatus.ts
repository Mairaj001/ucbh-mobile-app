import { useRealtimeManager } from './useRealtimeManager';

// Legacy hooks for backward compatibility
export const useRealtimeStatus = () => {
  const manager = useRealtimeManager();
  
  return {
    isConnected: manager.isConnected,
    connectionState: manager.connectionStatus === 'connected' ? 'open' : 'closed',
    lastHeartbeat: manager.lastHeartbeat,
    activeChannels: manager.activeSubscriptions,
  };
};

// Hook for simple connection status check
export const useRealtimeConnection = () => {
  const { isConnected } = useRealtimeManager();
  return isConnected;
};

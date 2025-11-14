import useAuthStore from "@/features/auth/auth";
import { useRealtimeManager } from "@/hooks/useRealtimeManager";
import React, { createContext, useContext, useEffect } from "react";

interface RealtimeContextValue {
  isConnected: boolean;
  connectionStatus: "connecting" | "connected" | "disconnected" | "error";
  activeSubscriptions: number;
  lastHeartbeat: Date | null;
}

const RealtimeContext = createContext<RealtimeContextValue | undefined>(
  undefined
);

interface RealtimeProviderProps {
  children: React.ReactNode;
}

export const RealtimeProvider: React.FC<RealtimeProviderProps> = ({
  children,
}) => {
  const { user } = useAuthStore();
  const realtimeManager = useRealtimeManager();

  // Initialize realtime when user is authenticated
  useEffect(() => {
    if (user?.id) {
      console.log("🔥 RealtimeProvider: User authenticated, realtime enabled");
    } else {
      console.log(
        "⏸️ RealtimeProvider: User not authenticated, realtime disabled"
      );
    }
  }, [user?.id]);

  const contextValue: RealtimeContextValue = {
    isConnected: realtimeManager.isConnected,
    connectionStatus: realtimeManager.connectionStatus,
    activeSubscriptions: realtimeManager.activeSubscriptions,
    lastHeartbeat: realtimeManager.lastHeartbeat,
  };

  return (
    <RealtimeContext.Provider value={contextValue}>
      {children}
    </RealtimeContext.Provider>
  );
};

export const useRealtimeContext = () => {
  const context = useContext(RealtimeContext);
  if (context === undefined) {
    throw new Error(
      "useRealtimeContext must be used within a RealtimeProvider"
    );
  }
  return context;
};

'use client';

import { useEffect, useState, useRef } from 'react';
import io, { Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function useSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Connect to Socket.IO server
    if (!socket) {
      socket = io(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000', {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5,
      });

      socket.on('connect', () => {
        console.log('[v0] Socket connected to server');
        setIsConnected(true);
        setIsLoading(false);
      });

      socket.on('disconnect', () => {
        console.log('[v0] Socket disconnected from server');
        setIsConnected(false);
      });

      socket.on('connect_error', (error) => {
        console.error('[v0] Socket connection error:', error);
        setIsLoading(false);
      });
    }

    socketRef.current = socket;

    return () => {
      // Don't disconnect - keep persistent connection
    };
  }, []);

  return {
    socket: socketRef.current,
    isConnected,
    isLoading,
  };
}

export function joinCampaign(campaignId: string) {
  if (socket) {
    socket.emit('join-campaign', campaignId);
  }
}

export function leaveCampaign(campaignId: string) {
  if (socket) {
    socket.emit('leave-campaign', campaignId);
  }
}

export function joinInvitee(inviteeId: string) {
  if (socket) {
    socket.emit('join-invitee', inviteeId);
  }
}

export function on(event: string, callback: (...args: any[]) => void) {
  if (socket) {
    socket.on(event, callback);
  }
}

export function off(event: string, callback?: (...args: any[]) => void) {
  if (socket) {
    socket.off(event, callback);
  }
}

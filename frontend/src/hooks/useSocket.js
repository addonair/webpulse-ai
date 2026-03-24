import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useQueryClient } from '@tanstack/react-query';

export function useSocket() {
  const socketRef = useRef(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = io('/', { transports: ['websocket', 'polling'] });
    socketRef.current = socket;

    socket.on('run:finished', () => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
    });

    return () => {
      socket.disconnect();
    };
  }, [queryClient]);

  return socketRef;
}

import { Server as HTTPServer } from 'http';
import { Socket as ServerSocket, Server } from 'socket.io';

let io: Server | null = null;

export function initializeSocket(httpServer: HTTPServer): Server {
  if (io) return io;

  io = new Server(httpServer, {
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    transports: ['websocket', 'polling'],
  });

  // Socket connection handler
  io.on('connection', (socket: ServerSocket) => {
    console.log('[v0] Socket connected:', socket.id);

    // Join campaign room for live feedback
    socket.on('join-campaign', (campaignId: string) => {
      socket.join(`campaign:${campaignId}`);
      console.log(`[v0] User joined campaign: ${campaignId}`);
    });

    // Leave campaign room
    socket.on('leave-campaign', (campaignId: string) => {
      socket.leave(`campaign:${campaignId}`);
    });

    // Join invitee room
    socket.on('join-invitee', (inviteeId: string) => {
      socket.join(`invitee:${inviteeId}`);
    });

    socket.on('disconnect', () => {
      console.log('[v0] Socket disconnected:', socket.id);
    });
  });

  return io;
}

export function getIO(): Server | null {
  return io;
}

export function emitFeedback(campaignId: string, feedback: any) {
  if (!io) return;
  io.to(`campaign:${campaignId}`).emit('new-feedback', feedback);
}

export function emitInviteeUpdate(campaignId: string, invitee: any) {
  if (!io) return;
  io.to(`campaign:${campaignId}`).emit('invitee-updated', invitee);
}

export function emitCallEvent(inviteeId: string, event: any) {
  if (!io) return;
  io.to(`invitee:${inviteeId}`).emit('call-event', event);
}

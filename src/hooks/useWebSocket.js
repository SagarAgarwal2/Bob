import { useCallback, useEffect, useRef, useState } from 'react';
import webSocketManager from '../utils/WebSocketManager';

/**
 * Custom React hook for WebSocket communication
 * Provides easy integration with React components
 */
export const useWebSocket = (autoConnect = true) => {
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [lastMessage, setLastMessage] = useState(null);
  const [error, setError] = useState(null);
  const listenersRef = useRef(new Map());

  // Handle connection status changes
  const handleConnectionChange = useCallback((data) => {
    setConnectionStatus(data.status);
    if (data.status === 'failed') {
      setError(data.reason || 'Connection failed');
    } else {
      setError(null);
    }
  }, []);

  // Handle incoming messages
  const handleMessage = useCallback((message) => {
    setLastMessage({
      ...message,
      receivedAt: Date.now()
    });
  }, []);

  // Handle WebSocket errors
  const handleError = useCallback((error) => {
    setError(error.message || 'WebSocket error occurred');
  }, []);

  // Connect to WebSocket
  const connect = useCallback(() => {
    webSocketManager.connect();
  }, []);

  // Disconnect from WebSocket
  const disconnect = useCallback(() => {
    webSocketManager.disconnect();
  }, []);

  // Send message through WebSocket
  const sendMessage = useCallback((type, data) => {
    return webSocketManager.send(type, data);
  }, []);

  // Subscribe to specific message types
  const subscribe = useCallback((eventType, callback) => {
    // Store the callback reference
    if (!listenersRef.current.has(eventType)) {
      listenersRef.current.set(eventType, new Set());
    }
    listenersRef.current.get(eventType).add(callback);

    // Add listener to WebSocket manager
    webSocketManager.on(eventType, callback);

    // Return unsubscribe function
    return () => {
      webSocketManager.off(eventType, callback);
      if (listenersRef.current.has(eventType)) {
        listenersRef.current.get(eventType).delete(callback);
      }
    };
  }, []);

  // Get current connection status
  const getStatus = useCallback(() => {
    return webSocketManager.getStatus();
  }, []);

  // Setup effect for WebSocket lifecycle
  useEffect(() => {
    // Add global listeners
    webSocketManager.on('connection', handleConnectionChange);
    webSocketManager.on('message', handleMessage);
    webSocketManager.on('error', handleError);

    // Auto-connect if enabled
    if (autoConnect) {
      connect();
    }

    // Cleanup function
    return () => {
      // Remove global listeners
      webSocketManager.off('connection', handleConnectionChange);
      webSocketManager.off('message', handleMessage);
      webSocketManager.off('error', handleError);

      // Remove all component-specific listeners
      listenersRef.current.forEach((callbacks, eventType) => {
        callbacks.forEach(callback => {
          webSocketManager.off(eventType, callback);
        });
      });
      listenersRef.current.clear();
    };
  }, [autoConnect, connect, handleConnectionChange, handleMessage, handleError]);

  return {
    connectionStatus,
    lastMessage,
    error,
    connect,
    disconnect,
    sendMessage,
    subscribe,
    getStatus,
    isConnected: connectionStatus === 'connected',
    isConnecting: connectionStatus === 'connecting',
    isDisconnected: connectionStatus === 'disconnected'
  };
};

/**
 * Hook for subscribing to specific WebSocket events
 */
export const useWebSocketSubscription = (eventType, callback, dependencies = []) => {
  const { subscribe } = useWebSocket(false);

  useEffect(() => {
    if (eventType && callback) {
      const unsubscribe = subscribe(eventType, callback);
      return unsubscribe;
    }
  }, [eventType, subscribe, ...dependencies]);
};

/**
 * Hook for auction-specific WebSocket events
 */
export const useAuctionWebSocket = () => {
  const { sendMessage, subscribe, isConnected } = useWebSocket();
  const [auctionData, setAuctionData] = useState({});
  const [bidUpdates, setBidUpdates] = useState([]);

  // Subscribe to auction events
  useEffect(() => {
    const unsubscribeBid = subscribe('bid_update', (data) => {
      setAuctionData(prev => ({
        ...prev,
        [data.playerId]: {
          ...prev[data.playerId],
          currentBid: data.amount,
          bidHistory: [...(prev[data.playerId]?.bidHistory || []), data]
        }
      }));
      setBidUpdates(prev => [data, ...prev.slice(0, 9)]); // Keep last 10 updates
    });

    const unsubscribeTimer = subscribe('timer_update', (data) => {
      setAuctionData(prev => ({
        ...prev,
        [data.playerId]: {
          ...prev[data.playerId],
          timeRemaining: data.timeRemaining
        }
      }));
    });

    const unsubscribeWinner = subscribe('auction_ended', (data) => {
      setAuctionData(prev => ({
        ...prev,
        [data.playerId]: {
          ...prev[data.playerId],
          status: 'ended',
          winner: data.winner
        }
      }));
    });

    return () => {
      unsubscribeBid();
      unsubscribeTimer();
      unsubscribeWinner();
    };
  }, [subscribe]);

  // Send bid
  const placeBid = useCallback((playerId, amount, bidderName) => {
    return sendMessage('place_bid', {
      playerId,
      amount,
      bidderName,
      timestamp: Date.now()
    });
  }, [sendMessage]);

  // Join auction room
  const joinAuction = useCallback((playerId) => {
    return sendMessage('join_auction', { playerId });
  }, [sendMessage]);

  // Leave auction room
  const leaveAuction = useCallback((playerId) => {
    return sendMessage('leave_auction', { playerId });
  }, [sendMessage]);

  return {
    auctionData,
    bidUpdates,
    placeBid,
    joinAuction,
    leaveAuction,
    isConnected
  };
};

/**
 * Hook for polling-specific WebSocket events
 */
export const usePollingWebSocket = () => {
  const { sendMessage, subscribe, isConnected } = useWebSocket();
  const [pollResults, setPollResults] = useState({});
  const [voteUpdates, setVoteUpdates] = useState([]);

  // Subscribe to polling events
  useEffect(() => {
    const unsubscribeVote = subscribe('vote_update', (data) => {
      setPollResults(prev => ({
        ...prev,
        [data.pollId]: {
          ...prev[data.pollId],
          teams: data.teams,
          totalVotes: data.totalVotes
        }
      }));
      setVoteUpdates(prev => [data, ...prev.slice(0, 9)]); // Keep last 10 updates
    });

    const unsubscribePollReset = subscribe('poll_reset', (data) => {
      setPollResults(prev => ({
        ...prev,
        [data.pollId]: {
          ...prev[data.pollId],
          teams: data.teams.map(team => ({ ...team, votes: 0, percentage: 0 })),
          totalVotes: 0
        }
      }));
    });

    return () => {
      unsubscribeVote();
      unsubscribePollReset();
    };
  }, [subscribe]);

  // Submit vote
  const submitVote = useCallback((pollId, teamId, userId) => {
    return sendMessage('submit_vote', {
      pollId,
      teamId,
      userId,
      timestamp: Date.now()
    });
  }, [sendMessage]);

  // Join poll room
  const joinPoll = useCallback((pollId) => {
    return sendMessage('join_poll', { pollId });
  }, [sendMessage]);

  // Leave poll room
  const leavePoll = useCallback((pollId) => {
    return sendMessage('leave_poll', { pollId });
  }, [sendMessage]);

  return {
    pollResults,
    voteUpdates,
    submitVote,
    joinPoll,
    leavePoll,
    isConnected
  };
};

export default useWebSocket;
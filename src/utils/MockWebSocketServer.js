/**
 * Mock WebSocket Server for Development Testing
 * Simulates real-time auction and polling functionality
 */

class MockWebSocketServer {
  constructor() {
    this.clients = new Set();
    this.auctionRooms = new Map();
    this.pollRooms = new Map();
    this.auctionData = new Map();
    this.pollData = new Map();
    this.timers = new Map();
    
    this.initializeMockData();
  }

  /**
   * Initialize mock auction and poll data
   */
  initializeMockData() {
    // Mock auction data
    const mockAuctions = [
      {
        playerId: '1',
        currentBid: 2500,
        bidHistory: [
          { bidder: 'Team Alpha', amount: 2000, timestamp: Date.now() - 3600000 },
          { bidder: 'Code Warriors', amount: 2300, timestamp: Date.now() - 1800000 },
          { bidder: 'Debug Masters', amount: 2500, timestamp: Date.now() - 900000 }
        ],
        timeRemaining: 2 * 24 * 60 * 60 * 1000, // 2 days
        status: 'active'
      },
      {
        playerId: '2',
        currentBid: 3200,
        bidHistory: [
          { bidder: 'Algorithm Aces', amount: 2800, timestamp: Date.now() - 7200000 },
          { bidder: 'Future Coders', amount: 3000, timestamp: Date.now() - 3600000 },
          { bidder: 'Elite Squad', amount: 3200, timestamp: Date.now() - 1200000 }
        ],
        timeRemaining: 1.5 * 24 * 60 * 60 * 1000, // 1.5 days
        status: 'active'
      }
    ];

    mockAuctions.forEach(auction => {
      this.auctionData.set(auction.playerId, auction);
      this.startAuctionTimer(auction.playerId);
    });

    // Mock poll data
    const mockPolls = [
      {
        pollId: 'favorite',
        teams: [
          { id: 'alpha-coders', name: 'Alpha Coders', votes: 45, percentage: 25.0 },
          { id: 'beta-builders', name: 'Beta Builders', votes: 38, percentage: 21.1 },
          { id: 'gamma-geeks', name: 'Gamma Geeks', votes: 52, percentage: 28.9 },
          { id: 'delta-devs', name: 'Delta Devs', votes: 25, percentage: 13.9 },
          { id: 'epsilon-elite', name: 'Epsilon Elite', votes: 20, percentage: 11.1 }
        ],
        totalVotes: 180
      },
      {
        pollId: 'prediction',
        teams: [
          { id: 'alpha-coders', name: 'Alpha Coders', votes: 32, percentage: 22.4 },
          { id: 'beta-builders', name: 'Beta Builders', votes: 28, percentage: 19.6 },
          { id: 'gamma-geeks', name: 'Gamma Geeks', votes: 48, percentage: 33.6 },
          { id: 'delta-devs', name: 'Delta Devs', votes: 18, percentage: 12.6 },
          { id: 'epsilon-elite', name: 'Epsilon Elite', votes: 17, percentage: 11.9 }
        ],
        totalVotes: 143
      }
    ];

    mockPolls.forEach(poll => {
      this.pollData.set(poll.pollId, poll);
    });
  }

  /**
   * Add client connection
   */
  addClient(client) {
    this.clients.add(client);
    console.log(`Mock WebSocket: Client connected. Total clients: ${this.clients.size}`);
    
    // Send initial data
    this.sendToClient(client, 'connection', { status: 'connected' });
    
    // Send current auction data
    this.auctionData.forEach((auction, playerId) => {
      this.sendToClient(client, 'auction_data', { playerId, ...auction });
    });
    
    // Send current poll data
    this.pollData.forEach((poll, pollId) => {
      this.sendToClient(client, 'poll_data', { pollId, ...poll });
    });
  }

  /**
   * Remove client connection
   */
  removeClient(client) {
    this.clients.delete(client);
    
    // Remove from all rooms
    this.auctionRooms.forEach((clients, playerId) => {
      clients.delete(client);
    });
    this.pollRooms.forEach((clients, pollId) => {
      clients.delete(client);
    });
    
    console.log(`Mock WebSocket: Client disconnected. Total clients: ${this.clients.size}`);
  }

  /**
   * Handle incoming messages
   */
  handleMessage(client, message) {
    try {
      const { type, data } = JSON.parse(message);
      
      switch (type) {
        case 'ping':
          this.sendToClient(client, 'pong');
          break;
          
        case 'join_auction':
          this.joinAuctionRoom(client, data.playerId);
          break;
          
        case 'leave_auction':
          this.leaveAuctionRoom(client, data.playerId);
          break;
          
        case 'place_bid':
          this.handleBid(data);
          break;
          
        case 'join_poll':
          this.joinPollRoom(client, data.pollId);
          break;
          
        case 'leave_poll':
          this.leavePollRoom(client, data.pollId);
          break;
          
        case 'submit_vote':
          this.handleVote(data);
          break;
          
        default:
          console.log(`Mock WebSocket: Unknown message type: ${type}`);
      }
    } catch (error) {
      console.error('Mock WebSocket: Error handling message:', error);
    }
  }

  /**
   * Join auction room
   */
  joinAuctionRoom(client, playerId) {
    if (!this.auctionRooms.has(playerId)) {
      this.auctionRooms.set(playerId, new Set());
    }
    this.auctionRooms.get(playerId).add(client);
    
    // Send current auction data
    const auction = this.auctionData.get(playerId);
    if (auction) {
      this.sendToClient(client, 'auction_data', { playerId, ...auction });
    }
  }

  /**
   * Leave auction room
   */
  leaveAuctionRoom(client, playerId) {
    if (this.auctionRooms.has(playerId)) {
      this.auctionRooms.get(playerId).delete(client);
    }
  }

  /**
   * Handle bid placement
   */
  handleBid(data) {
    const { playerId, amount, bidderName, timestamp } = data;
    const auction = this.auctionData.get(playerId);
    
    if (!auction || auction.status !== 'active') {
      return;
    }
    
    // Validate bid amount
    if (amount <= auction.currentBid) {
      return;
    }
    
    // Update auction data
    const newBid = { bidder: bidderName, amount, timestamp };
    auction.currentBid = amount;
    auction.bidHistory.push(newBid);
    
    // Extend timer if bid is placed in last 5 minutes
    if (auction.timeRemaining < 5 * 60 * 1000) {
      auction.timeRemaining = Math.max(auction.timeRemaining, 5 * 60 * 1000);
    }
    
    // Broadcast update to auction room
    this.broadcastToAuctionRoom(playerId, 'bid_update', {
      playerId,
      amount,
      bidderName,
      timestamp,
      currentBid: auction.currentBid,
      bidHistory: auction.bidHistory.slice(-5) // Last 5 bids
    });
    
    console.log(`Mock WebSocket: Bid placed - ${bidderName}: $${amount} for player ${playerId}`);
  }

  /**
   * Join poll room
   */
  joinPollRoom(client, pollId) {
    if (!this.pollRooms.has(pollId)) {
      this.pollRooms.set(pollId, new Set());
    }
    this.pollRooms.get(pollId).add(client);
    
    // Send current poll data
    const poll = this.pollData.get(pollId);
    if (poll) {
      this.sendToClient(client, 'poll_data', { pollId, ...poll });
    }
  }

  /**
   * Leave poll room
   */
  leavePollRoom(client, pollId) {
    if (this.pollRooms.has(pollId)) {
      this.pollRooms.get(pollId).delete(client);
    }
  }

  /**
   * Handle vote submission
   */
  handleVote(data) {
    const { pollId, teamId, userId, timestamp } = data;
    const poll = this.pollData.get(pollId);
    
    if (!poll) {
      return;
    }
    
    // Find team and increment vote
    const team = poll.teams.find(t => t.id === teamId);
    if (!team) {
      return;
    }
    
    team.votes += 1;
    poll.totalVotes += 1;
    
    // Recalculate percentages
    poll.teams.forEach(t => {
      t.percentage = poll.totalVotes > 0 ? ((t.votes / poll.totalVotes) * 100).toFixed(1) : 0;
    });
    
    // Broadcast update to poll room
    this.broadcastToPollRoom(pollId, 'vote_update', {
      pollId,
      teamId,
      teams: poll.teams,
      totalVotes: poll.totalVotes,
      timestamp
    });
    
    console.log(`Mock WebSocket: Vote submitted - ${teamId} in poll ${pollId}`);
  }

  /**
   * Start auction timer
   */
  startAuctionTimer(playerId) {
    const timer = setInterval(() => {
      const auction = this.auctionData.get(playerId);
      if (!auction || auction.status !== 'active') {
        clearInterval(timer);
        this.timers.delete(playerId);
        return;
      }
      
      auction.timeRemaining -= 1000; // Decrease by 1 second
      
      if (auction.timeRemaining <= 0) {
        // Auction ended
        auction.status = 'ended';
        auction.timeRemaining = 0;
        
        const winner = auction.bidHistory.length > 0 
          ? auction.bidHistory[auction.bidHistory.length - 1].bidder 
          : null;
        
        this.broadcastToAuctionRoom(playerId, 'auction_ended', {
          playerId,
          winner,
          finalBid: auction.currentBid
        });
        
        clearInterval(timer);
        this.timers.delete(playerId);
        
        console.log(`Mock WebSocket: Auction ended for player ${playerId}, winner: ${winner}`);
      } else {
        // Send timer update every 10 seconds
        if (Math.floor(auction.timeRemaining / 1000) % 10 === 0) {
          this.broadcastToAuctionRoom(playerId, 'timer_update', {
            playerId,
            timeRemaining: auction.timeRemaining
          });
        }
      }
    }, 1000);
    
    this.timers.set(playerId, timer);
  }

  /**
   * Broadcast message to auction room
   */
  broadcastToAuctionRoom(playerId, type, data) {
    const clients = this.auctionRooms.get(playerId);
    if (clients) {
      clients.forEach(client => {
        this.sendToClient(client, type, data);
      });
    }
  }

  /**
   * Broadcast message to poll room
   */
  broadcastToPollRoom(pollId, type, data) {
    const clients = this.pollRooms.get(pollId);
    if (clients) {
      clients.forEach(client => {
        this.sendToClient(client, type, data);
      });
    }
  }

  /**
   * Send message to specific client
   */
  sendToClient(client, type, data = {}) {
    if (client && typeof client.send === 'function') {
      try {
        client.send(JSON.stringify({ type, data, timestamp: Date.now() }));
      } catch (error) {
        console.error('Mock WebSocket: Error sending message to client:', error);
      }
    }
  }

  /**
   * Broadcast message to all clients
   */
  broadcast(type, data) {
    this.clients.forEach(client => {
      this.sendToClient(client, type, data);
    });
  }

  /**
   * Simulate random activity
   */
  startRandomActivity() {
    // Random bids every 30-60 seconds
    setInterval(() => {
      const activeAuctions = Array.from(this.auctionData.entries())
        .filter(([_, auction]) => auction.status === 'active');
      
      if (activeAuctions.length > 0) {
        const [playerId, auction] = activeAuctions[Math.floor(Math.random() * activeAuctions.length)];
        const bidders = ['Team Alpha', 'Code Warriors', 'Debug Masters', 'Algorithm Aces', 'Future Coders'];
        const bidder = bidders[Math.floor(Math.random() * bidders.length)];
        const amount = auction.currentBid + Math.floor(Math.random() * 500) + 100;
        
        this.handleBid({ playerId, amount, bidderName: bidder, timestamp: Date.now() });
      }
    }, Math.random() * 30000 + 30000); // 30-60 seconds
    
    // Random votes every 10-20 seconds
    setInterval(() => {
      const polls = Array.from(this.pollData.keys());
      if (polls.length > 0) {
        const pollId = polls[Math.floor(Math.random() * polls.length)];
        const poll = this.pollData.get(pollId);
        const teamId = poll.teams[Math.floor(Math.random() * poll.teams.length)].id;
        
        this.handleVote({ pollId, teamId, userId: `user_${Date.now()}`, timestamp: Date.now() });
      }
    }, Math.random() * 10000 + 10000); // 10-20 seconds
  }

  /**
   * Stop all timers and cleanup
   */
  cleanup() {
    this.timers.forEach(timer => clearInterval(timer));
    this.timers.clear();
    this.clients.clear();
    this.auctionRooms.clear();
    this.pollRooms.clear();
  }
}

export default MockWebSocketServer;
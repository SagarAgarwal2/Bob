import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useInView } from 'react-intersection-observer';
import './AuctionSection.css';

const AuctionSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [localAuctionData, setLocalAuctionData] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [bidAmount, setBidAmount] = useState('');
  const [bidderName, setBidderName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // WebSocket integration (disabled for now)
  const wsAuctionData = {};
  const bidUpdates = [];
  const isConnected = false;
  const wsBid = () => false;
  const joinAuction = () => {};
  const leaveAuction = () => {};

  // Mock auction data
  const initialAuctionData = [
    {
      id: 1,
      name: "Alex Rodriguez",
      role: "Full-Stack Developer",
      skills: ["React", "Node.js", "Python", "AWS"],
      rating: "Expert",
      currentBid: 2500,
      minimumBid: 2600,
      bidHistory: [
        { bidder: "Team Alpha", amount: 2000, timestamp: new Date(Date.now() - 3600000) },
        { bidder: "Code Warriors", amount: 2300, timestamp: new Date(Date.now() - 1800000) },
        { bidder: "Debug Masters", amount: 2500, timestamp: new Date(Date.now() - 900000) }
      ],
      timeRemaining: 2 * 24 * 60 * 60 * 1000, // 2 days in milliseconds
      status: 'active',
      image: '/assets/player-alex.jpg'
    },
    {
      id: 2,
      name: "Sarah Chen",
      role: "Algorithm Specialist",
      skills: ["C++", "Dynamic Programming", "Graph Theory", "Mathematics"],
      rating: "Candidate Master",
      currentBid: 3200,
      minimumBid: 3300,
      bidHistory: [
        { bidder: "Algorithm Aces", amount: 2800, timestamp: new Date(Date.now() - 7200000) },
        { bidder: "Future Coders", amount: 3000, timestamp: new Date(Date.now() - 3600000) },
        { bidder: "Elite Squad", amount: 3200, timestamp: new Date(Date.now() - 1200000) }
      ],
      timeRemaining: 1.5 * 24 * 60 * 60 * 1000, // 1.5 days in milliseconds
      status: 'active',
      image: '/assets/player-sarah.jpg'
    },
    {
      id: 3,
      name: "Marcus Johnson",
      role: "System Architect",
      skills: ["System Design", "Microservices", "Docker", "Kubernetes"],
      rating: "Specialist",
      currentBid: 2800,
      minimumBid: 2900,
      bidHistory: [
        { bidder: "System Masters", amount: 2200, timestamp: new Date(Date.now() - 5400000) },
        { bidder: "Tech Titans", amount: 2500, timestamp: new Date(Date.now() - 2700000) },
        { bidder: "Code Architects", amount: 2800, timestamp: new Date(Date.now() - 600000) }
      ],
      timeRemaining: 3 * 24 * 60 * 60 * 1000, // 3 days in milliseconds
      status: 'active',
      image: '/assets/player-marcus.jpg'
    }
  ];

  useEffect(() => {
    setLocalAuctionData(initialAuctionData);
  }, []);

  // Merge local and WebSocket auction data
  const auctionData = localAuctionData.map(localAuction => {
    const wsData = wsAuctionData[localAuction.id];
    if (wsData) {
      return {
        ...localAuction,
        currentBid: wsData.currentBid || localAuction.currentBid,
        bidHistory: wsData.bidHistory || localAuction.bidHistory,
        timeRemaining: wsData.timeRemaining || localAuction.timeRemaining,
        status: wsData.status || localAuction.status
      };
    }
    return localAuction;
  });

  // Join auction rooms when component mounts
  useEffect(() => {
    if (isConnected) {
      auctionData.forEach(auction => {
        joinAuction(auction.id);
      });
    }

    return () => {
      if (isConnected) {
        auctionData.forEach(auction => {
          leaveAuction(auction.id);
        });
      }
    };
  }, [isConnected, joinAuction, leaveAuction]);

  // Show toast notifications for bid updates
  useEffect(() => {
    if (bidUpdates.length > 0) {
      const latestUpdate = bidUpdates[0];
      const player = auctionData.find(p => p.id === latestUpdate.playerId);
      if (player) {
        toast.success(
          `New bid: $${latestUpdate.amount.toLocaleString()} by ${latestUpdate.bidderName} for ${player.name}`,
          { duration: 3000 }
        );
      }
    }
  }, [bidUpdates, auctionData]);

  // Timer countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setLocalAuctionData(prevData => 
        prevData.map(player => ({
          ...player,
          timeRemaining: Math.max(0, player.timeRemaining - 1000)
        }))
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTimeRemaining = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const days = Math.floor(totalSeconds / (24 * 3600));
    const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`;
    } else {
      return `${minutes}m ${seconds}s`;
    }
  };

  const handlePlaceBid = useCallback(async (playerId) => {
    if (!bidAmount || !bidderName) {
      toast.error('Please enter both bid amount and your team name');
      return;
    }

    const player = auctionData.find(p => p.id === playerId);
    const bidValue = parseFloat(bidAmount);

    if (bidValue < player.minimumBid) {
      toast.error(`Minimum bid is $${player.minimumBid}`);
      return;
    }

    setIsSubmitting(true);

    try {
      if (isConnected) {
        // Use WebSocket for real-time bidding
        const success = wsBid(playerId, bidValue, bidderName);
        if (success) {
          toast.success(`Bid placed successfully for $${bidValue}!`);
        } else {
          toast.error('Failed to place bid. Connection issue.');
        }
      } else {
        // Fallback to local state update
        await new Promise(resolve => setTimeout(resolve, 1000));

        setLocalAuctionData(prevData => 
          prevData.map(p => {
            if (p.id === playerId) {
              return {
                ...p,
                currentBid: bidValue,
                minimumBid: bidValue + 100,
                bidHistory: [
                  ...p.bidHistory,
                  {
                    bidder: bidderName,
                    amount: bidValue,
                    timestamp: new Date()
                  }
                ]
              };
            }
            return p;
          })
        );

        toast.success(`Bid placed successfully for $${bidValue}!`);
      }

      setBidAmount('');
      setBidderName('');
      setSelectedPlayer(null);
    } catch (error) {
      toast.error('Failed to place bid. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [bidAmount, bidderName, auctionData, isConnected, wsBid]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="auction" className="auction-section section" aria-labelledby="auction-title" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 
            id="auction-title" 
            className="section-title"
            variants={cardVariants}
          >
            Live Player Auction
          </motion.h2>

          <motion.p 
            className="section-description"
            variants={cardVariants}
          >
            Participate in our ongoing auction! Bid for players and build your dream team.
          </motion.p>

          {/* Auction Stats */}
          <motion.div 
            className="auction-stats"
            variants={cardVariants}
          >
            <div className="stat-card">
              <div className="stat-number">{auctionData.length}</div>
              <div className="stat-label">Active Auctions</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                ${auctionData.reduce((sum, player) => sum + player.currentBid, 0).toLocaleString()}
              </div>
              <div className="stat-label">Total Bids</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {auctionData.reduce((sum, player) => sum + player.bidHistory.length, 0)}
              </div>
              <div className="stat-label">Total Bids Placed</div>
            </div>
          </motion.div>

          {/* Auction Grid */}
          <motion.div 
            className="auction-grid"
            variants={containerVariants}
          >
            {auctionData.map((player) => (
              <motion.div
                key={player.id}
                className="auction-card"
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="auction-card-header">
                  <div className="player-image-container">
                    <img 
                      src={player.image} 
                      alt={player.name}
                      className="player-image"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/100x100/1a1a2e/ffffff?text=${player.name.split(' ').map(n => n[0]).join('')}`;
                      }}
                    />
                    <div className="player-status">
                      <span className={`status-indicator ${player.status}`}></span>
                      {player.status}
                    </div>
                  </div>
                  <div className="player-info">
                    <h3>{player.name}</h3>
                    <p className="player-role">{player.role}</p>
                    <div className="player-rating">Rating: {player.rating}</div>
                  </div>
                </div>

                <div className="player-skills">
                  {player.skills.map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>

                <div className="auction-info">
                  <div className="current-bid">
                    <span className="bid-label">Current Bid</span>
                    <span className="bid-amount">${player.currentBid.toLocaleString()}</span>
                  </div>
                  <div className="minimum-bid">
                    <span className="bid-label">Minimum Bid</span>
                    <span className="bid-amount">${player.minimumBid.toLocaleString()}</span>
                  </div>
                </div>

                <div className="time-remaining">
                  <div className="timer-icon">⏰</div>
                  <div className="timer-text">
                    <span className="timer-label">Time Remaining</span>
                    <span className={`timer-value ${player.timeRemaining < 24 * 60 * 60 * 1000 ? 'urgent' : ''}`}>
                      {formatTimeRemaining(player.timeRemaining)}
                    </span>
                  </div>
                </div>

                <div className="bid-history">
                  <h4>Recent Bids</h4>
                  <div className="bid-list">
                    {player.bidHistory.slice(-3).reverse().map((bid, index) => (
                      <div key={index} className="bid-item">
                        <span className="bidder-name">{bid.bidder}</span>
                        <span className="bid-amount">${bid.amount.toLocaleString()}</span>
                        <span className="bid-time">
                          {new Date(bid.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="auction-actions">
                  <motion.button
                    className="btn btn-primary place-bid-btn"
                    onClick={() => setSelectedPlayer(player)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={player.timeRemaining === 0}
                  >
                    {player.timeRemaining === 0 ? 'Auction Ended' : 'Place Bid'}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bid Modal */}
      <AnimatePresence>
        {selectedPlayer && (
          <motion.div 
            className="bid-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-overlay" onClick={() => setSelectedPlayer(null)}></div>
            <motion.div 
              className="modal-content"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="modal-header">
                <h3>Place Bid for {selectedPlayer.name}</h3>
                <button 
                  className="modal-close" 
                  onClick={() => setSelectedPlayer(null)}
                  aria-label="Close modal"
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                <div className="bid-form">
                  <div className="current-info">
                    <div className="info-item">
                      <span>Current Bid:</span>
                      <span>${selectedPlayer.currentBid.toLocaleString()}</span>
                    </div>
                    <div className="info-item">
                      <span>Minimum Bid:</span>
                      <span>${selectedPlayer.minimumBid.toLocaleString()}</span>
                    </div>
                    <div className="info-item">
                      <span>Time Remaining:</span>
                      <span className={selectedPlayer.timeRemaining < 24 * 60 * 60 * 1000 ? 'urgent' : ''}>
                        {formatTimeRemaining(selectedPlayer.timeRemaining)}
                      </span>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="bidAmount">Your Bid Amount ($)</label>
                    <input
                      id="bidAmount"
                      type="number"
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                      min={selectedPlayer.minimumBid}
                      placeholder={`Minimum: $${selectedPlayer.minimumBid}`}
                      className="bid-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="bidderName">Team Name</label>
                    <input
                      id="bidderName"
                      type="text"
                      value={bidderName}
                      onChange={(e) => setBidderName(e.target.value)}
                      placeholder="Enter your team name"
                      className="bid-input"
                    />
                  </div>

                  <div className="form-actions">
                    <button
                      className="btn btn-secondary"
                      onClick={() => setSelectedPlayer(null)}
                    >
                      Cancel
                    </button>
                    <motion.button
                      className="btn btn-primary"
                      onClick={() => handlePlaceBid(selectedPlayer.id)}
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="loading-spinner"></span>
                          Placing Bid...
                        </>
                      ) : (
                        'Place Bid'
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AuctionSection;
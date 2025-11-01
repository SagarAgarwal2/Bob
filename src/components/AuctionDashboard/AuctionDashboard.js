import { useCallback, useEffect, useState } from 'react';
import { getAvailablePlayers, teams } from '../../data/auctionData';
import './AuctionDashboard.css';

const AuctionDashboard = () => {
  const [currentPlayer, setCurrentPlayer] = useState(null);
  const [currentBid, setCurrentBid] = useState(0);
  const [currentBidder, setCurrentBidder] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(15);
  const [isAuctionActive, setIsAuctionActive] = useState(false);
  const [auctionPhase, setAuctionPhase] = useState('waiting'); // waiting, bidding, sold, completed
  const [isPaused, setIsPaused] = useState(false);
  const [bidHistory, setBidHistory] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [availablePlayers, setAvailablePlayers] = useState(getAvailablePlayers());
  const [teamsData, setTeamsData] = useState([...teams]);
  const [soldPlayers, setSoldPlayers] = useState([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);

  const handlePlayerSold = useCallback(() => {
    if (!currentPlayer || auctionPhase === 'sold') return; // Prevent double execution

    if (currentBidder) {
      // Player sold to highest bidder
      setSoldPlayers(prev => {
        // Check if player is already sold to prevent duplicates
        if (prev.some(p => p.id === currentPlayer.id)) return prev;

        return [...prev, {
          ...currentPlayer,
          soldTo: currentBidder.name,
          soldPrice: currentBid,
          soldTime: new Date().toLocaleTimeString()
        }];
      });

      // Update teams data
      setTeamsData(prev => prev.map(team =>
        team.id === currentBidder.id
          ? {
            ...team,
            remainingBudget: team.remainingBudget - currentBid,
            players: team.players.includes(currentPlayer.id)
              ? team.players
              : [...team.players, currentPlayer.id]
          }
          : team
      ));
    }

    setAuctionPhase('sold');
    setTimeout(() => {
      moveToNextPlayer();
    }, 3000); // Show sold status for 3 seconds
  }, [currentPlayer, currentBidder, currentBid, auctionPhase]);

  // Timer effect for auction countdown
  useEffect(() => {
    let timer;
    if (isAuctionActive && timeRemaining > 0 && auctionPhase === 'bidding' && !isPaused) {
      timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            // Time's up - sell the player
            handlePlayerSold();
            return 15;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isAuctionActive, timeRemaining, auctionPhase, isPaused, handlePlayerSold]);

  const startAuction = () => {
    const available = availablePlayers.filter(p => !soldPlayers.some(sp => sp.id === p.id));
    if (available.length > 0) {
      const player = available[0];
      setCurrentPlayer(player);
      setCurrentBid(player.basePrice);
      setCurrentBidder(null);
      setTimeRemaining(15);
      setIsAuctionActive(true);
      setAuctionPhase('bidding');
    }
  };

  const handleBid = useCallback((teamId, bidAmount) => {
    if (!isAuctionActive || auctionPhase !== 'bidding') return;

    const team = teamsData.find(t => t.id === teamId);
    if (!team || team.remainingBudget < bidAmount || bidAmount <= currentBid) return;

    const newBid = Math.max(bidAmount, currentBid + 100);
    setCurrentBid(newBid);
    setCurrentBidder(team);
    setTimeRemaining(15); // Reset timer on new bid

    // Add to bid history
    setBidHistory(prev => [
      {
        teamName: team.name,
        amount: newBid,
        time: new Date().toLocaleTimeString(),
        playerId: currentPlayer.id
      },
      ...prev.slice(0, 9) // Keep last 10 bids
    ]);
  }, [isAuctionActive, auctionPhase, currentBid, currentPlayer, teamsData]);

  const moveToNextPlayer = () => {
    const available = availablePlayers.filter(p => !soldPlayers.some(sp => sp.id === p.id));

    if (available.length > 1) {
      const nextPlayer = available.find(p => p.id !== currentPlayer?.id);
      if (nextPlayer) {
        setCurrentPlayer(nextPlayer);
        setCurrentBid(nextPlayer.basePrice);
        setCurrentBidder(null);
        setTimeRemaining(15);
        setAuctionPhase('bidding');
      } else {
        setAuctionPhase('completed');
        setIsAuctionActive(false);
      }
    } else {
      setAuctionPhase('completed');
      setIsAuctionActive(false);
    }
  };

  const resetAuction = () => {
    setCurrentPlayer(null);
    setCurrentBid(0);
    setCurrentBidder(null);
    setTimeRemaining(15);
    setIsAuctionActive(false);
    setAuctionPhase('waiting');
    setBidHistory([]);
    setSoldPlayers([]);
    setCurrentPlayerIndex(0);
    setTeamsData([...teams]);
    setAvailablePlayers(getAvailablePlayers());
    setIsPaused(false);
  };

  const pauseAuction = () => {
    setIsPaused(true);
  };

  const resumeAuction = () => {
    setIsPaused(false);
  };

  const stopAuction = () => {
    setIsAuctionActive(false);
    setAuctionPhase('waiting');
    setTimeRemaining(15);
    setIsPaused(false);
  };

  const undoLastSale = () => {
    if (soldPlayers.length === 0) return;

    const lastSoldPlayer = soldPlayers[soldPlayers.length - 1];

    // Remove from sold players
    setSoldPlayers(prev => prev.slice(0, -1));

    // Restore team budget
    setTeamsData(prev => prev.map(team => {
      const soldToTeam = team.players.includes(lastSoldPlayer.id);
      if (soldToTeam) {
        return {
          ...team,
          remainingBudget: team.remainingBudget + lastSoldPlayer.soldPrice,
          players: team.players.filter(playerId => playerId !== lastSoldPlayer.id)
        };
      }
      return team;
    }));

    // Remove last bid from history if it was for this player
    setBidHistory(prev => prev.filter(bid => bid.playerId !== lastSoldPlayer.id));
  };

  const goBack = () => {
    window.history.back();
  };

  const getRemainingPlayers = () => {
    return availablePlayers.filter(p => !soldPlayers.some(sp => sp.id === p.id));
  };

  return (
    <section id="auction" className="section auction-dashboard" style={{ padding: '4rem 0', background: 'linear-gradient(135deg, #1a1a2e, #16213e)', color: 'white' }}>
      <div className="container">
        <h2 className="section-title" style={{ color: 'white', textAlign: 'center', marginBottom: '1rem' }}>
          🔨 Live Auction Dashboard
        </h2>
        <p className="section-description" style={{ color: 'rgba(255,255,255,0.9)', textAlign: 'center', marginBottom: '3rem' }}>
          Real-time bidding for Battle of Bytes participants
        </p>
        <div className="auction-status" style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="status-indicator"></span>
          {isAuctionActive ? (isPaused ? 'AUCTION PAUSED' : 'LIVE AUCTION') : 'AUCTION READY'}
        </div>

        {/* Auction Control Buttons */}
        <div className="auction-controls" style={{ textAlign: 'center', marginBottom: '2rem' }}>
          {isAuctionActive && !isPaused && (
            <button onClick={pauseAuction} className="control-btn pause-btn">
              ⏸️ Pause Timer
            </button>
          )}
          {isAuctionActive && isPaused && (
            <button onClick={resumeAuction} className="control-btn resume-btn">
              ▶️ Resume Timer
            </button>
          )}
          {isAuctionActive && (
            <button onClick={stopAuction} className="control-btn stop-btn">
              ⏹️ Stop Auction
            </button>
          )}
          {soldPlayers.length > 0 && (
            <button onClick={undoLastSale} className="control-btn undo-btn">
              ↩️ Undo Last Sale
            </button>
          )}
          <button onClick={resetAuction} className="control-btn reset-btn">
            🔄 Reset All
          </button>
        </div>

        <div className="dashboard-container">
          {/* Main Auction Area */}
          <div className="main-auction">
            {auctionPhase === 'waiting' && (
              <div className="auction-start">
                <div className="start-card">
                  <h2>🏆 Battle of Bytes Player Auction</h2>
                  <p>Ready to start the auction with {getRemainingPlayers().length} available players</p>
                  <button onClick={startAuction} className="start-btn">
                    🚀 Start Auction
                  </button>
                  <button onClick={resetAuction} className="reset-btn">
                    🔄 Reset Auction
                  </button>
                </div>
              </div>
            )}

            {auctionPhase === 'completed' && (
              <div className="auction-completed">
                <div className="completed-card">
                  <h2>🎉 Auction Completed!</h2>
                  <p>{soldPlayers.length} players have been sold</p>
                  <button onClick={resetAuction} className="reset-btn">
                    🔄 Start New Auction
                  </button>
                </div>
              </div>
            )}

            {(auctionPhase === 'bidding' || auctionPhase === 'sold') && currentPlayer && (
              <>
                {/* Current Player */}
                <div className="current-player">
                  <div className="player-card">
                    <div className="player-image">
                      <div className="player-placeholder">
                        {currentPlayer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                    <div className="player-info">
                      <h2>{currentPlayer.name}</h2>
                      <p className="player-role">{currentPlayer.program}</p>
                      <div className="player-stats">
                        <span>Experience: {currentPlayer.experience}</span>
                        <span>Rating: ⭐ {currentPlayer.rating}/10</span>
                        <span>Base Price: ${currentPlayer.basePrice}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bid Section */}
                <div className="bid-section">
                  <div className="current-bid">
                    <h3>Current Highest Bid</h3>
                    <div className="bid-amount">${currentBid.toLocaleString()}</div>
                    <p className="leading-bidder">
                      {currentBidder ? `by ${currentBidder.name}` : 'No bids yet'}
                    </p>
                  </div>

                  <div className="timer">
                    <h3>Time Remaining</h3>
                    <div className="countdown">
                      <span className="time-value" style={{
                        color: timeRemaining <= 5 ? '#ef4444' : timeRemaining <= 10 ? '#f59e0b' : '#10b981'
                      }}>
                        {String(timeRemaining).padStart(2, '0')}
                      </span>
                      <span className="time-label">Seconds</span>
                    </div>
                    {auctionPhase === 'sold' && (
                      <div className="sold-message">
                        🎉 SOLD to {currentBidder?.name || 'No bidder'}!
                      </div>
                    )}
                  </div>

                  <div className="bid-controls">
                    <h3>Quick Bid</h3>
                    <div className="bid-buttons">
                      <button
                        onClick={() => handleBid(selectedTeam, currentBid + 100)}
                        className="bid-btn"
                        disabled={!selectedTeam || auctionPhase !== 'bidding'}
                      >
                        +$100
                      </button>
                      <button
                        onClick={() => handleBid(selectedTeam, currentBid + 250)}
                        className="bid-btn"
                        disabled={!selectedTeam || auctionPhase !== 'bidding'}
                      >
                        +$250
                      </button>
                      <button
                        onClick={() => handleBid(selectedTeam, currentBid + 500)}
                        className="bid-btn primary"
                        disabled={!selectedTeam || auctionPhase !== 'bidding'}
                      >
                        +$500
                      </button>
                      <button
                        onClick={() => handleBid(selectedTeam, currentBid + 1000)}
                        className="bid-btn"
                        disabled={!selectedTeam || auctionPhase !== 'bidding'}
                      >
                        +$1000
                      </button>
                    </div>
                    <p className="next-bid">
                      {selectedTeam ? `Selected: ${teamsData.find(t => t.id === selectedTeam)?.name}` : 'Select a team to bid'}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="auction-sidebar">
            {/* Team Selection */}
            <div className="team-selection">
              <h3>Select Your Team</h3>
              <div className="teams-grid">
                {teamsData.map(team => (
                  <div
                    key={team.id}
                    className={`team-card ${selectedTeam === team.id ? 'selected' : ''}`}
                    onClick={() => setSelectedTeam(team.id)}
                    style={{ borderColor: team.color }}
                  >
                    <div className="team-info">
                      <h4>{team.name}</h4>
                      <p>Budget: ${team.remainingBudget.toLocaleString()}</p>
                      <p>Players: {team.players.length}/{team.maxPlayers}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bid History */}
            <div className="bid-history">
              <h3>Recent Bids</h3>
              <div className="bid-list">
                {bidHistory.length === 0 ? (
                  <p className="no-bids">No bids yet</p>
                ) : (
                  bidHistory.map((bid, index) => (
                    <div key={index} className="bid-item">
                      <div className="bid-info">
                        <span className="bidder">{bid.teamName}</span>
                        <span className="amount">${bid.amount.toLocaleString()}</span>
                      </div>
                      <span className="bid-time">{bid.time}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Sold Players */}
            <div className="sold-players">
              <h3>Sold Players ({soldPlayers.length})</h3>
              <div className="sold-list">
                {soldPlayers.length === 0 ? (
                  <p className="no-sales">No players sold yet</p>
                ) : (
                  soldPlayers.slice(-5).reverse().map((player, index) => (
                    <div key={index} className="sold-item">
                      <div className="sold-info">
                        <span className="player-name">{player.name}</span>
                        <span className="sold-to">{player.soldTo}</span>
                        <span className="sold-price">${player.soldPrice.toLocaleString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Remaining Players */}
            <div className="remaining-players">
              <h3>Remaining Players ({getRemainingPlayers().length})</h3>
              <div className="remaining-list">
                {getRemainingPlayers().slice(0, 5).map(player => (
                  <div key={player.id} className="remaining-item">
                    <span className="player-name">{player.name}</span>
                    <span className="player-role">{player.program}</span>
                    <span className="base-price">${player.basePrice}</span>
                  </div>
                ))}
                {getRemainingPlayers().length > 5 && (
                  <p className="more-players">+{getRemainingPlayers().length - 5} more players</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuctionDashboard;
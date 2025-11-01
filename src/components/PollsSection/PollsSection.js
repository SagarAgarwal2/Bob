import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useInView } from 'react-intersection-observer';
import './PollsSection.css';

const PollsSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [activePoll, setActivePoll] = useState('favorite');
  const [userVotes, setUserVotes] = useState({});
  const [localPollData, setLocalPollData] = useState({});
  const [timeUntilReset, setTimeUntilReset] = useState(0);

  // WebSocket integration (disabled for now)
  const wsPollResults = {};
  const voteUpdates = [];
  const isConnected = false;
  const wsSubmitVote = () => false;
  const joinPoll = () => {};
  const leavePoll = () => {};

  // Mock teams data
  const teamsData = [
    {
      id: 'alpha-coders',
      name: 'Alpha Coders',
      logo: '/assets/team-alpha.png',
      description: 'Strategic masterminds with exceptional problem-solving skills',
      members: 4,
      avgRating: 'Expert'
    },
    {
      id: 'beta-builders',
      name: 'Beta Builders',
      logo: '/assets/team-beta.png',
      description: 'Innovative developers focused on clean, efficient code',
      members: 4,
      avgRating: 'Candidate Master'
    },
    {
      id: 'gamma-geeks',
      name: 'Gamma Geeks',
      logo: '/assets/team-gamma.png',
      description: 'Algorithm specialists with deep mathematical knowledge',
      members: 4,
      avgRating: 'Expert'
    },
    {
      id: 'delta-devs',
      name: 'Delta Devs',
      logo: '/assets/team-delta.png',
      description: 'Full-stack powerhouse with diverse technical expertise',
      members: 4,
      avgRating: 'Specialist'
    },
    {
      id: 'epsilon-elite',
      name: 'Epsilon Elite',
      logo: '/assets/team-epsilon.png',
      description: 'Competitive programming veterans with proven track record',
      members: 4,
      avgRating: 'Candidate Master'
    },
    {
      id: 'zeta-zone',
      name: 'Zeta Zone',
      logo: '/assets/team-zeta.png',
      description: 'Rising stars bringing fresh perspectives to challenges',
      members: 4,
      avgRating: 'Specialist'
    }
  ];

  // Initialize poll data
  useEffect(() => {
    const initialPollData = {
      favorite: {
        title: 'Favorite Team',
        description: 'Vote for your favorite team in the Battle of Bytes competition',
        type: 'single',
        teams: teamsData.map(team => ({
          ...team,
          votes: Math.floor(Math.random() * 100) + 20, // Mock initial votes
        }))
      },
      prediction: {
        title: 'Winner Prediction',
        description: 'Who do you think will win the Battle of Bytes competition?',
        type: 'single',
        teams: teamsData.map(team => ({
          ...team,
          votes: Math.floor(Math.random() * 80) + 10, // Mock initial votes
        }))
      }
    };

    // Calculate percentages
    Object.keys(initialPollData).forEach(pollType => {
      const totalVotes = initialPollData[pollType].teams.reduce((sum, team) => sum + team.votes, 0);
      initialPollData[pollType].teams = initialPollData[pollType].teams.map(team => ({
        ...team,
        percentage: totalVotes > 0 ? ((team.votes / totalVotes) * 100).toFixed(1) : 0
      }));
      initialPollData[pollType].totalVotes = totalVotes;
    });

    setLocalPollData(initialPollData);

    // Load user votes from localStorage
    const savedVotes = localStorage.getItem('battleOfBytesVotes');
    if (savedVotes) {
      setUserVotes(JSON.parse(savedVotes));
    }
  }, []);

  // Merge local and WebSocket poll data
  const pollData = Object.keys(localPollData).reduce((merged, pollId) => {
    const localPoll = localPollData[pollId];
    const wsPoll = wsPollResults[pollId];
    
    if (wsPoll) {
      merged[pollId] = {
        ...localPoll,
        teams: wsPoll.teams || localPoll.teams,
        totalVotes: wsPoll.totalVotes || localPoll.totalVotes
      };
    } else {
      merged[pollId] = localPoll;
    }
    
    return merged;
  }, {});

  // Join poll rooms when component mounts
  useEffect(() => {
    if (isConnected) {
      Object.keys(localPollData).forEach(pollId => {
        joinPoll(pollId);
      });
    }

    return () => {
      if (isConnected) {
        Object.keys(localPollData).forEach(pollId => {
          leavePoll(pollId);
        });
      }
    };
  }, [isConnected, joinPoll, leavePoll, localPollData]);

  // Show toast notifications for vote updates
  useEffect(() => {
    if (voteUpdates.length > 0) {
      const latestUpdate = voteUpdates[0];
      const team = teamsData.find(t => t.id === latestUpdate.teamId);
      if (team) {
        toast.success(
          `New vote for ${team.name} in ${latestUpdate.pollId} poll!`,
          { duration: 2000 }
        );
      }
    }
  }, [voteUpdates]);

  // Calculate time until next reset (next midnight)
  useEffect(() => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    setTimeUntilReset(tomorrow.getTime() - now.getTime());
  }, []);

  // Countdown timer for daily reset
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeUntilReset(prev => {
        if (prev <= 1000) {
          // Reset polls
          handleDailyReset();
          return 24 * 60 * 60 * 1000; // 24 hours
        }
        return prev - 1000;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleDailyReset = useCallback(() => {
    // Reset all votes locally
    setLocalPollData(prevData => {
      const resetData = { ...prevData };
      Object.keys(resetData).forEach(pollType => {
        resetData[pollType].teams = resetData[pollType].teams.map(team => ({
          ...team,
          votes: 0,
          percentage: 0
        }));
        resetData[pollType].totalVotes = 0;
      });
      return resetData;
    });

    setUserVotes({});
    localStorage.removeItem('battleOfBytesVotes');
    toast.success('Polls have been reset for the new day!');
  }, []);

  const handleVote = useCallback((pollType, teamId) => {
    // Check if user already voted in this poll
    if (userVotes[pollType]) {
      toast.error(`You have already voted in the ${pollData[pollType]?.title} poll today`);
      return;
    }

    const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    if (isConnected) {
      // Use WebSocket for real-time voting
      const success = wsSubmitVote(pollType, teamId, userId);
      if (success) {
        // Update user votes locally
        const newUserVotes = { ...userVotes, [pollType]: teamId };
        setUserVotes(newUserVotes);
        localStorage.setItem('battleOfBytesVotes', JSON.stringify(newUserVotes));

        const teamName = teamsData.find(team => team.id === teamId)?.name;
        toast.success(`Vote cast for ${teamName}!`);
      } else {
        toast.error('Failed to cast vote. Connection issue.');
      }
    } else {
      // Fallback to local state update
      setLocalPollData(prevData => {
        const newData = { ...prevData };
        const poll = newData[pollType];
        
        // Increment vote for selected team
        poll.teams = poll.teams.map(team => {
          if (team.id === teamId) {
            return { ...team, votes: team.votes + 1 };
          }
          return team;
        });

        // Recalculate percentages
        const totalVotes = poll.teams.reduce((sum, team) => sum + team.votes, 0);
        poll.teams = poll.teams.map(team => ({
          ...team,
          percentage: totalVotes > 0 ? ((team.votes / totalVotes) * 100).toFixed(1) : 0
        }));
        poll.totalVotes = totalVotes;

        return newData;
      });

      // Update user votes
      const newUserVotes = { ...userVotes, [pollType]: teamId };
      setUserVotes(newUserVotes);
      localStorage.setItem('battleOfBytesVotes', JSON.stringify(newUserVotes));

      const teamName = teamsData.find(team => team.id === teamId)?.name;
      toast.success(`Vote cast for ${teamName}!`);
    }
  }, [userVotes, pollData, teamsData, isConnected, wsSubmitVote]);

  const formatTimeRemaining = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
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

  const currentPoll = pollData[activePoll];

  return (
    <section id="polls" className="polls-section section" aria-labelledby="polls-title" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 
            id="polls-title" 
            className="section-title"
            variants={itemVariants}
          >
            Team Polls & Predictions
          </motion.h2>

          <motion.p 
            className="section-description"
            variants={itemVariants}
          >
            Vote for your favorite teams and make predictions about the winners!
          </motion.p>

          {/* Poll Navigation */}
          <motion.div 
            className="poll-navigation"
            variants={itemVariants}
          >
            <button
              className={`poll-nav-btn ${activePoll === 'favorite' ? 'active' : ''}`}
              onClick={() => setActivePoll('favorite')}
            >
              <span className="poll-icon">❤️</span>
              Favorite Team
            </button>
            <button
              className={`poll-nav-btn ${activePoll === 'prediction' ? 'active' : ''}`}
              onClick={() => setActivePoll('prediction')}
            >
              <span className="poll-icon">🏆</span>
              Winner Prediction
            </button>
          </motion.div>

          {/* Reset Timer */}
          <motion.div 
            className="reset-timer"
            variants={itemVariants}
          >
            <div className="timer-info">
              <span className="timer-icon">🔄</span>
              <div className="timer-text">
                <span className="timer-label">Polls reset in:</span>
                <span className="timer-value">{formatTimeRemaining(timeUntilReset)}</span>
              </div>
            </div>
          </motion.div>

          {/* Current Poll */}
          <AnimatePresence mode="wait">
            {currentPoll && (
              <motion.div
                key={activePoll}
                className="poll-container"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="poll-header">
                  <h3>{currentPoll.title}</h3>
                  <p>{currentPoll.description}</p>
                  <div className="poll-stats">
                    <span className="total-votes">
                      Total Votes: {currentPoll.totalVotes || 0}
                    </span>
                    {userVotes[activePoll] && (
                      <span className="user-vote-status">
                        ✅ You voted for {teamsData.find(t => t.id === userVotes[activePoll])?.name}
                      </span>
                    )}
                  </div>
                </div>

                <div className="teams-grid">
                  {currentPoll.teams?.map((team, index) => (
                    <motion.div
                      key={team.id}
                      className={`team-card ${userVotes[activePoll] === team.id ? 'voted' : ''}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      onClick={() => handleVote(activePoll, team.id)}
                    >
                      <div className="team-header">
                        <div className="team-logo">
                          <img 
                            src={team.logo} 
                            alt={`${team.name} logo`}
                            onError={(e) => {
                              e.target.src = `https://via.placeholder.com/80x80/1a1a2e/ffffff?text=${team.name.split(' ').map(n => n[0]).join('')}`;
                            }}
                          />
                        </div>
                        <div className="team-info">
                          <h4>{team.name}</h4>
                          <p className="team-description">{team.description}</p>
                        </div>
                      </div>

                      <div className="team-stats">
                        <div className="stat-item">
                          <span className="stat-label">Members:</span>
                          <span className="stat-value">{team.members}</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-label">Avg Rating:</span>
                          <span className="stat-value">{team.avgRating}</span>
                        </div>
                      </div>

                      <div className="vote-section">
                        <div className="vote-bar">
                          <div 
                            className="vote-progress"
                            style={{ width: `${team.percentage || 0}%` }}
                          ></div>
                        </div>
                        <div className="vote-info">
                          <span className="vote-count">{team.votes} votes</span>
                          <span className="vote-percentage">{team.percentage || 0}%</span>
                        </div>
                      </div>

                      {!userVotes[activePoll] && (
                        <div className="vote-action">
                          <motion.button
                            className="vote-btn"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Vote for {team.name}
                          </motion.button>
                        </div>
                      )}

                      {userVotes[activePoll] === team.id && (
                        <div className="voted-indicator">
                          <span className="voted-icon">✅</span>
                          <span>Your Vote</span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Poll Results Summary */}
          <motion.div 
            className="poll-summary"
            variants={itemVariants}
          >
            <h3>Live Results</h3>
            <div className="results-chart">
              {currentPoll?.teams?.sort((a, b) => b.votes - a.votes).map((team, index) => (
                <div key={team.id} className="result-item">
                  <div className="result-rank">#{index + 1}</div>
                  <div className="result-team">{team.name}</div>
                  <div className="result-votes">{team.votes} votes</div>
                  <div className="result-percentage">{team.percentage}%</div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PollsSection;
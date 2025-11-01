import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import './HallOfFame.css';

const HallOfFame = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [selectedWinner, setSelectedWinner] = useState(null);

  // Mock data for past winners
  const hallOfFameData = [
    {
      id: 1,
      year: "2023",
      teamName: "Quantum Coders",
      captain: "Alex Chen",
      members: ["Alex Chen", "Sarah Kim", "Marcus Johnson", "Elena Rodriguez", "David Park"],
      achievement: "Grand Champion",
      description: "Dominated the competition with innovative algorithms and flawless execution. Their quantum-inspired approach to problem-solving revolutionized the tournament.",
      stats: {
        problemsSolved: 47,
        totalScore: 2850,
        winRate: "94%",
        avgSolveTime: "12.3 min"
      },
      highlights: [
        "Fastest solution to the Dynamic Programming challenge",
        "Perfect score in Graph Theory round",
        "Most creative algorithm design"
      ],
      trophy: "🏆",
      color: "#ffd700",
      image: "/assets/team-quantum-2023.jpg"
    },
    {
      id: 2,
      year: "2022",
      teamName: "Binary Legends",
      captain: "Priya Sharma",
      members: ["Priya Sharma", "James Wilson", "Lisa Zhang", "Ahmed Hassan", "Maria Garcia"],
      achievement: "Champions",
      description: "Legendary performance with consistent excellence across all rounds. Known for their collaborative approach and strategic thinking.",
      stats: {
        problemsSolved: 43,
        totalScore: 2720,
        winRate: "89%",
        avgSolveTime: "14.7 min"
      },
      highlights: [
        "Undefeated in team challenges",
        "Best collaborative problem-solving",
        "Highest consistency rating"
      ],
      trophy: "🥇",
      color: "#c0c0c0",
      image: "/assets/team-binary-2022.jpg"
    },
    {
      id: 3,
      year: "2021",
      teamName: "Code Crusaders",
      captain: "Ryan O'Connor",
      members: ["Ryan O'Connor", "Aisha Patel", "Tom Anderson", "Yuki Tanaka", "Carlos Mendez"],
      achievement: "Champions",
      description: "First-ever Battle of Bytes champions who set the standard for excellence. Their innovative debugging techniques became legendary.",
      stats: {
        problemsSolved: 39,
        totalScore: 2580,
        winRate: "87%",
        avgSolveTime: "16.2 min"
      },
      highlights: [
        "Inaugural tournament winners",
        "Revolutionary debugging approach",
        "Mentored future champions"
      ],
      trophy: "🏅",
      color: "#cd7f32",
      image: "/assets/team-crusaders-2021.jpg"
    },
    {
      id: 4,
      year: "2023",
      teamName: "Algorithm Aces",
      captain: "Sophie Laurent",
      members: ["Sophie Laurent", "Kevin Wu", "Isabella Santos", "Raj Patel", "Emma Thompson"],
      achievement: "Runner-up",
      description: "Exceptional performance with groundbreaking optimization techniques. Known for their mathematical precision and elegant solutions.",
      stats: {
        problemsSolved: 44,
        totalScore: 2790,
        winRate: "91%",
        avgSolveTime: "13.8 min"
      },
      highlights: [
        "Best optimization algorithms",
        "Highest mathematical accuracy",
        "Most elegant code solutions"
      ],
      trophy: "🥈",
      color: "#c0c0c0",
      image: "/assets/team-aces-2023.jpg"
    },
    {
      id: 5,
      year: "2022",
      teamName: "Debug Masters",
      captain: "Michael Chang",
      members: ["Michael Chang", "Anna Kowalski", "Hassan Ali", "Grace Liu", "Diego Morales"],
      achievement: "Third Place",
      description: "Masters of debugging and code optimization. Their systematic approach to problem-solving earned them respect across the community.",
      stats: {
        problemsSolved: 41,
        totalScore: 2650,
        winRate: "85%",
        avgSolveTime: "15.4 min"
      },
      highlights: [
        "Fastest debugging techniques",
        "Best code optimization",
        "Most improved team award"
      ],
      trophy: "🥉",
      color: "#cd7f32",
      image: "/assets/team-debug-2022.jpg"
    },
    {
      id: 6,
      year: "2021",
      teamName: "Syntax Warriors",
      captain: "Fatima Al-Zahra",
      members: ["Fatima Al-Zahra", "Lucas Silva", "Mei Chen", "Arjun Gupta", "Zoe Martinez"],
      achievement: "Innovation Award",
      description: "Recognized for their creative problem-solving approaches and innovative use of data structures. Pioneers of the hybrid algorithm methodology.",
      stats: {
        problemsSolved: 37,
        totalScore: 2480,
        winRate: "82%",
        avgSolveTime: "17.1 min"
      },
      highlights: [
        "Most innovative solutions",
        "Creative data structure usage",
        "Hybrid algorithm pioneers"
      ],
      trophy: "💡",
      color: "#9c27b0",
      image: "/assets/team-syntax-2021.jpg"
    }
  ];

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

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
  };

  const handleViewDetails = (winner) => {
    setSelectedWinner(winner);
  };

  const closeModal = () => {
    setSelectedWinner(null);
  };

  return (
    <section id="hall-of-fame" className="hall-of-fame-section section" aria-labelledby="hall-of-fame-title" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2
            id="hall-of-fame-title"
            className="section-title text-gradient-cosmic"
            variants={cardVariants}
          >
            🏆 Hall of Fame
          </motion.h2>

          <motion.p
            className="section-description"
            variants={cardVariants}
          >
            Celebrating the legendary teams and brilliant minds who have conquered the Battle of Bytes arena
          </motion.p>

          {/* Champions Grid */}
          <motion.div 
            className="champions-grid"
            variants={containerVariants}
          >
            {hallOfFameData.map((winner, index) => (
              <motion.div
                key={winner.id}
                className={`champion-card ${winner.achievement.toLowerCase().replace(' ', '-')}`}
                variants={cardVariants}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleViewDetails(winner)}
              >
                <div className="champion-header">
                  <div className="champion-trophy" style={{ color: winner.color }}>
                    {winner.trophy}
                  </div>
                  <div className="champion-year">{winner.year}</div>
                </div>

                <div className="champion-image-container">
                  <img 
                    src={winner.image} 
                    alt={`${winner.teamName} team photo`}
                    className="champion-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className="champion-image-placeholder" style={{ display: 'none' }}>
                    {getInitials(winner.teamName)}
                  </div>
                </div>

                <div className="champion-info">
                  <h3 className="champion-team-name">{winner.teamName}</h3>
                  <p className="champion-achievement">{winner.achievement}</p>
                  <p className="champion-captain">Captain: {winner.captain}</p>
                  
                  <div className="champion-stats">
                    <div className="stat-item">
                      <span className="stat-value">{winner.stats.problemsSolved}</span>
                      <span className="stat-label">Problems Solved</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-value">{winner.stats.totalScore}</span>
                      <span className="stat-label">Total Score</span>
                    </div>
                  </div>

                  <div className="champion-highlights">
                    <h4>Key Achievements:</h4>
                    <ul>
                      {winner.highlights.slice(0, 2).map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="champion-actions">
                  <motion.button
                    className="btn-view-story"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Full Story
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Legacy Stats */}
          <motion.div 
            className="legacy-stats"
            variants={cardVariants}
          >
            <div className="stat-card">
              <div className="stat-number">3</div>
              <div className="stat-label">Tournament Years</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">30+</div>
              <div className="stat-label">Champion Teams</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">150+</div>
              <div className="stat-label">Elite Coders</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">500+</div>
              <div className="stat-label">Problems Solved</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Winner Details Modal */}
      <AnimatePresence>
        {selectedWinner && (
          <motion.div 
            className="winner-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-overlay" onClick={closeModal}></div>
            <motion.div 
              className="modal-content"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="modal-header">
                <div className="modal-title">
                  <span className="modal-trophy" style={{ color: selectedWinner.color }}>
                    {selectedWinner.trophy}
                  </span>
                  <h3>{selectedWinner.teamName}</h3>
                  <span className="modal-year">{selectedWinner.year}</span>
                </div>
                <button className="modal-close" onClick={closeModal} aria-label="Close modal">
                  ×
                </button>
              </div>
              
              <div className="modal-body">
                <div className="winner-story">
                  <div className="story-image">
                    <img 
                      src={selectedWinner.image} 
                      alt={`${selectedWinner.teamName} team photo`}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    <div className="story-image-placeholder" style={{ display: 'none' }}>
                      {getInitials(selectedWinner.teamName)}
                    </div>
                  </div>
                  
                  <div className="story-content">
                    <h4>{selectedWinner.achievement}</h4>
                    <p className="story-description">{selectedWinner.description}</p>
                    
                    <div className="team-members">
                      <h5>Team Members:</h5>
                      <ul>
                        {selectedWinner.members.map((member, idx) => (
                          <li key={idx} className={idx === 0 ? 'captain' : ''}>
                            {member} {idx === 0 && '(Captain)'}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="detailed-stats">
                      <h5>Tournament Statistics:</h5>
                      <div className="stats-grid">
                        <div className="stat-detail">
                          <span className="stat-label">Problems Solved:</span>
                          <span className="stat-value">{selectedWinner.stats.problemsSolved}</span>
                        </div>
                        <div className="stat-detail">
                          <span className="stat-label">Total Score:</span>
                          <span className="stat-value">{selectedWinner.stats.totalScore}</span>
                        </div>
                        <div className="stat-detail">
                          <span className="stat-label">Win Rate:</span>
                          <span className="stat-value">{selectedWinner.stats.winRate}</span>
                        </div>
                        <div className="stat-detail">
                          <span className="stat-label">Avg Solve Time:</span>
                          <span className="stat-value">{selectedWinner.stats.avgSolveTime}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="all-highlights">
                      <h5>Key Achievements:</h5>
                      <ul>
                        {selectedWinner.highlights.map((highlight, idx) => (
                          <li key={idx}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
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

export default HallOfFame;
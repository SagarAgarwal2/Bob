import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useInView } from 'react-intersection-observer';
import { players, teams } from '../../data/auctionData';
import './ParticipantsSection.css';

const ParticipantsSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [titleRef, titleInView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const [gridRef, gridInView] = useInView({
    threshold: 0.05,
    triggerOnce: true
  });

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedParticipant, setSelectedParticipant] = useState(null);

  const participantsData = {
    bidders: teams.map(team => ({
      id: team.id,
      name: team.name,
      image: `/assets/team-${team.name.toLowerCase().replace(/\s+/g, '-')}.jpg`,
      captain: team.captain,
      budget: team.budget,
      maxPlayers: team.maxPlayers,
      color: team.color,
      category: "bidders"
    })),
    players: players.map(player => ({
      id: player.id,
      name: player.name,
      role: `${player.program} Student`,
      description: `${player.experience} student with ${player.rating} rating, specializing in competitive programming.`,
      image: `/assets/player-${player.name.toLowerCase().replace(/\s+/g, '-')}.jpg`,
      experience: player.experience,
      rating: player.rating,
      program: player.program,
      basePrice: player.basePrice,
      category: "players"
    }))
  };

  const allParticipants = useMemo(() => {
    return [
      ...participantsData.bidders,
      ...participantsData.players
    ];
  }, []);

  const filteredParticipants = useMemo(() => {
    let filtered = allParticipants;

    if (activeFilter !== 'all') {
      filtered = filtered.filter(p => p.category === activeFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [allParticipants, activeFilter, searchTerm]);

  const getInitials = (name) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
  };

  const handleViewDetails = (participant) => {
    setSelectedParticipant(participant);
    toast.success(`Viewing details for ${participant.name}`);
  };

  const closeModal = () => {
    setSelectedParticipant(null);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const titleVariants = {
    hidden: {
      opacity: 0,
      y: -30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const descriptionVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.1
      }
    }
  };

  const controlsVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  return (
    <section id="participants" className="participants-section section" aria-labelledby="participants-title" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2
            id="participants-title"
            className="section-title"
            ref={titleRef}
            variants={titleVariants}
            initial="hidden"
            animate={titleInView || inView ? "visible" : "hidden"}
          >
            Event Participants
          </motion.h2>

          <motion.p
            className="section-description"
            variants={descriptionVariants}
            initial="hidden"
            animate={titleInView || inView ? "visible" : "hidden"}
          >
            Meet the amazing people who made the Battle of Bytes Auction Event possible
          </motion.p>

          {/* Filters and Search */}
          <motion.div
            className="participants-controls"
            variants={controlsVariants}
            initial="hidden"
            animate={titleInView || inView ? "visible" : "hidden"}
          >
            <div className="participants-filters">
              {['all', 'bidders', 'players'].map(filter => (
                <button
                  key={filter}
                  className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter === 'all' ? 'All' :
                    filter === 'bidders' ? 'Teams' :
                      filter === 'players' ? 'Participants' :
                        filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>

            <div className="participants-search">
              <input
                type="text"
                className="search-input"
                placeholder="Search participants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search participants"
              />
              {searchTerm && (
                <button
                  className="search-clear"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>
          </motion.div>

          {/* Participants Grid */}
          <motion.div
            className="participants-grid"
            ref={gridRef}
            variants={gridVariants}
            initial="hidden"
            animate={gridInView || inView ? "visible" : "hidden"}
            layout
          >
            <AnimatePresence>
              {filteredParticipants.map((participant, index) => (
                <motion.div
                  key={`${participant.category}-${participant.id}`}
                  className="participant-card"
                  variants={cardVariants}
                  layout
                  initial="hidden"
                  animate={gridInView || inView ? "visible" : "hidden"}
                  exit={{
                    opacity: 0,
                    scale: 0.8,
                    y: -20,
                    transition: { duration: 0.3 }
                  }}
                  whileHover={{
                    y: -12,
                    scale: 1.03,
                    rotateY: 5,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                    transition: { duration: 0.3, ease: "easeOut" }
                  }}
                  whileTap={{ scale: 0.98 }}
                  custom={index}
                >
                  <div className="participant-image-container">
                    <img
                      src={participant.image}
                      alt={participant.name}
                      className="participant-image"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    <div className="participant-image-placeholder" style={{ display: 'none' }}>
                      {getInitials(participant.name)}
                    </div>
                  </div>

                  <div className="participant-info">
                    <h4>{participant.name}</h4>
                    <p className="participant-role">{participant.role}</p>
                    <p className="participant-description">{participant.description}</p>

                    {/* Category-specific stats */}
                    <div className="participant-stats">
                      {participant.category === 'bidders' && (
                        <>
                          <div className="stat-item">
                            <span className="stat-label">Captain:</span>
                            <span className="stat-value">{participant.captain}</span>
                          </div>
                          <div className="stat-item">
                            <span className="stat-label">Budget:</span>
                            <span className="stat-value">₹{participant.budget}</span>
                          </div>
                          <div className="stat-item">
                            <span className="stat-label">Max Players:</span>
                            <span className="stat-value">{participant.maxPlayers}</span>
                          </div>
                        </>
                      )}

                      {participant.category === 'players' && (
                        <>
                          <div className="stat-item">
                            <span className="stat-label">Rating:</span>
                            <span className="stat-value">{participant.rating}</span>
                          </div>
                          <div className="stat-item">
                            <span className="stat-label">Experience:</span>
                            <span className="stat-value">{participant.experience}</span>
                          </div>
                          <div className="stat-item">
                            <span className="stat-label">Base Price:</span>
                            <span className="stat-value">₹{participant.basePrice}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="participant-actions">
                    <motion.button
                      className="btn-view-details"
                      onClick={() => handleViewDetails(participant)}
                      whileHover={{
                        scale: 1.08,
                        backgroundColor: "#e94560",
                        color: "#ffffff",
                        boxShadow: "0 8px 20px rgba(233, 69, 96, 0.3)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      View Details
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredParticipants.length === 0 && (
            <motion.div
              className="no-results"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.5, ease: "easeOut" }
              }}
              exit={{
                opacity: 0,
                y: -20,
                scale: 0.9,
                transition: { duration: 0.3 }
              }}
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                No participants found matching your criteria.
              </motion.p>
              <motion.button
                className="btn btn-secondary"
                onClick={() => {
                  setActiveFilter('all');
                  setSearchTerm('');
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Clear Filters
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Participant Modal */}
      <AnimatePresence>
        {selectedParticipant && (
          <motion.div
            className="participant-modal"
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
                <h3>{selectedParticipant.name}</h3>
                <button className="modal-close" onClick={closeModal} aria-label="Close modal">
                  ×
                </button>
              </div>
              <div className="modal-body">
                <div className="participant-detail">
                  <div className="detail-image">
                    <img
                      src={selectedParticipant.image}
                      alt={selectedParticipant.name}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    <div className="detail-image-placeholder" style={{ display: 'none' }}>
                      {getInitials(selectedParticipant.name)}
                    </div>
                  </div>
                  <div className="detail-info">
                    <h4>{selectedParticipant.role}</h4>
                    <p>{selectedParticipant.description}</p>

                    <div className="detail-stats">
                      {selectedParticipant.category === 'bidders' && (
                        <>
                          <div className="detail-section">
                            <h5>Team Information</h5>
                            <p><strong>Captain:</strong> {selectedParticipant.captain}</p>
                            <p><strong>Budget:</strong> ₹{selectedParticipant.budget}</p>
                            <p><strong>Max Players:</strong> {selectedParticipant.maxPlayers}</p>
                          </div>
                        </>
                      )}

                      {selectedParticipant.category === 'players' && (
                        <>
                          <div className="detail-section">
                            <h5>Player Information</h5>
                            <p><strong>Program:</strong> {selectedParticipant.program}</p>
                            <p><strong>Experience:</strong> {selectedParticipant.experience}</p>
                            <p><strong>Rating:</strong> {selectedParticipant.rating}</p>
                            <p><strong>Base Price:</strong> ₹{selectedParticipant.basePrice}</p>
                          </div>
                        </>
                      )}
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

export default ParticipantsSection;
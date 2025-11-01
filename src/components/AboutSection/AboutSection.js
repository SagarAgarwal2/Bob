import { motion } from 'framer-motion';
import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import './AboutSection.css';

const AboutSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [expandedSection, setExpandedSection] = useState(null);

  const timelineData = [
    {
      id: 1,
      title: "Event Announcement",
      description: "Battle of Bytes Auction Event was announced to the programming community",
      icon: "📢",
      date: "Week 1"
    },
    {
      id: 2,
      title: "Registration Opens",
      description: "Team captains and players registered for the auction event",
      icon: "📝",
      date: "Week 2"
    },
    {
      id: 3,
      title: "Auction Day",
      description: "Live English Auction conducted with competitive bidding",
      icon: "🔨",
      date: "Week 3"
    },
    {
      id: 4,
      title: "Team Formation",
      description: "Successful bidders formed their teams for the competition",
      icon: "👥",
      date: "Week 4"
    },
    {
      id: 5,
      title: "Competition Begins",
      description: "Battle of Bytes programming competition commenced",
      icon: "💻",
      date: "Week 5"
    }
  ];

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

  const timelineVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const toggleExpanded = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  return (
    <section id="about-event" className="about-section section" aria-labelledby="about-title" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 
            id="about-title" 
            className="section-title"
            variants={itemVariants}
          >
            About the Auction Event
          </motion.h2>

          {/* Event Hero Image */}
          <motion.div 
            className="event-hero-image"
            variants={itemVariants}
          >
            <div className="hero-image-container">
              <img 
                src="/assets/WhatsApp Image 2025-11-01 at 16.24.04_4950d957.jpg" 
                alt="Battle of Bytes trophy unveiling ceremony with event organizers"
                className="hero-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              <div className="hero-image-placeholder" style={{ display: 'none' }}>
                <div className="placeholder-content">
                  <div className="placeholder-icon">🏆</div>
                  <div className="placeholder-text">Battle of Bytes Event</div>
                  <div className="placeholder-subtitle">Trophy & Ceremony</div>
                </div>
              </div>
              <div className="image-overlay">
                <div className="overlay-content">
                  <h3>Battle of Bytes Event</h3>
                  <p>Celebrating excellence in competitive programming and team collaboration</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="about-content">
            <motion.div 
              className="about-text"
              variants={itemVariants}
            >
              <div className="about-card">
                <h3>What was the Battle of Bytes Auction?</h3>
                <p>
                  The Battle of Bytes Auction was an exciting English Auction event that brought 
                  together the programming community in a unique competitive format. This innovative 
                  event combined the thrill of traditional auctions with the strategic elements of 
                  team building for programming competitions.
                </p>
                <button 
                  className="read-more-btn"
                  onClick={() => toggleExpanded('auction-details')}
                  aria-expanded={expandedSection === 'auction-details'}
                >
                  {expandedSection === 'auction-details' ? 'Read Less' : 'Read More'}
                </button>
                
                {expandedSection === 'auction-details' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="expanded-content"
                  >
                    <p>
                      The event featured multiple rounds of bidding, strategic team formation, 
                      and real-time decision making that tested both programming knowledge and 
                      auction strategy skills.
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="about-card">
                <h3>English Auction Format</h3>
                <p>
                  Our auction followed the classic English Auction format, where bidding started 
                  at a base price and participants could place increasingly higher bids. The highest 
                  bidder at the end of the auction period won the player for their team, creating 
                  an engaging and competitive atmosphere.
                </p>
                <button 
                  className="read-more-btn"
                  onClick={() => toggleExpanded('format-details')}
                  aria-expanded={expandedSection === 'format-details'}
                >
                  {expandedSection === 'format-details' ? 'Read Less' : 'Read More'}
                </button>
                
                {expandedSection === 'format-details' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="expanded-content"
                  >
                    <p>
                      Each auction round lasted 72 hours, giving bidders time to strategize and 
                      make informed decisions about their team composition and budget allocation.
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="about-card">
                <h3>Purpose of the Event</h3>
                <p>
                  The primary purpose was to create an interactive team formation process for the 
                  Battle of Bytes programming competition. This allowed team captains to strategically 
                  bid for skilled programmers, creating balanced and competitive teams while fostering 
                  community engagement.
                </p>
                <button 
                  className="read-more-btn"
                  onClick={() => toggleExpanded('purpose-details')}
                  aria-expanded={expandedSection === 'purpose-details'}
                >
                  {expandedSection === 'purpose-details' ? 'Read Less' : 'Read More'}
                </button>
                
                {expandedSection === 'purpose-details' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="expanded-content"
                  >
                    <p>
                      Beyond team formation, the event served as a networking opportunity and 
                      a way to showcase programming talent within the community.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>

            <motion.div 
              className="about-images"
              variants={itemVariants}
            >
              <div className="image-grid">
                <motion.div 
                  className="about-image-container"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src="/assets/auction-moment.jpg" 
                    alt="Exciting moment during the auction" 
                    className="about-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1a1a2e/ffffff?text=Auction+Moment';
                    }}
                  />
                  <div className="image-overlay">
                    <p>Intense bidding moments</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="about-image-container"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src="/assets/event-crowd.jpg" 
                    alt="Participants engaged in the auction" 
                    className="about-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/16213e/ffffff?text=Event+Crowd';
                    }}
                  />
                  <div className="image-overlay">
                    <p>Engaged participants</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Event Timeline */}
          <motion.div 
            className="event-timeline"
            variants={itemVariants}
          >
            <h3>Event Timeline</h3>
            <div className="timeline-container">
              {timelineData.map((item, index) => (
                <motion.div 
                  key={item.id}
                  className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                  variants={timelineVariants}
                  transition={{ delay: index * 0.2 }}
                >
                  <div className="timeline-icon">{item.icon}</div>
                  <div className="timeline-content">
                    <div className="timeline-info">
                      <div className="timeline-date">{item.date}</div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
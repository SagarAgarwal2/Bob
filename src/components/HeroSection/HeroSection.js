import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import './HeroSection.css';

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.pageYOffset);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      {/* Parallax Background */}
      <div 
        className="hero-background"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`
        }}
      >
        <div className="hero-gradient"></div>
        <div className="hero-pattern"></div>
      </div>

      {/* Hero Content */}
      <motion.div 
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          id="hero-title" 
          className="hero-title"
          variants={itemVariants}
        >
          <span className="hero-title-main">Battle of Bytes</span>
          <span className="hero-title-accent">Auction Event</span>
        </motion.h1>

        <motion.p 
          className="hero-subtitle"
          variants={itemVariants}
        >
          Experience the thrill of competitive programming through our interactive 
          auction platform where strategy meets skill in team formation
        </motion.p>

        <motion.div 
          className="hero-actions"
          variants={itemVariants}
        >
          <motion.button
            className="btn btn-primary hero-btn"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleScrollToSection('auction')}
          >
            <span className="btn-icon">🔥</span>
            Join Live Auction
          </motion.button>

          <motion.button
            className="btn btn-secondary hero-btn"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleScrollToSection('about-event')}
          >
            <span className="btn-icon">📖</span>
            Learn More
          </motion.button>
        </motion.div>

        {/* Hero Stats */}
        <motion.div 
          className="hero-stats"
          variants={itemVariants}
        >
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Participants</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">9</div>
            <div className="stat-label">Teams Formed</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">72hrs</div>
            <div className="stat-label">Auction Duration</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="scroll-indicator-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span className="scroll-text">Scroll to explore</span>
      </motion.div>

      {/* Floating Elements */}
      <div className="floating-elements">
        <motion.div 
          className="floating-element floating-element-1"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          💻
        </motion.div>
        <motion.div 
          className="floating-element floating-element-2"
          animate={{
            y: [0, -15, 0],
            rotate: [0, -3, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        >
          🏆
        </motion.div>
        <motion.div 
          className="floating-element floating-element-3"
          animate={{
            y: [0, -25, 0],
            rotate: [0, 8, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          ⚡
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
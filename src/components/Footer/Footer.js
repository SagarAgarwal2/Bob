import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Event', href: '#about-event' },
    { name: 'Participants', href: '#participants' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Live Auction', href: '#auction' },
    { name: 'Team Polls', href: '#polls' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    {
      name: 'Twitter',
      href: 'https://twitter.com/battleofbytes',
      icon: '🐦',
      ariaLabel: 'Follow us on Twitter'
    },
    {
      name: 'Discord',
      href: 'https://discord.gg/battleofbytes',
      icon: '💬',
      ariaLabel: 'Join our Discord server'
    },
    {
      name: 'GitHub',
      href: 'https://github.com/battleofbytes',
      icon: '💻',
      ariaLabel: 'Follow us on GitHub'
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/company/battleofbytes',
      icon: '💼',
      ariaLabel: 'Connect with us on LinkedIn'
    }
  ];

  const handleLinkClick = (href) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        const headerHeight = 80;
        const elementPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    } else {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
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
    hidden: { opacity: 0, y: 20 },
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
    <footer className="footer" role="contentinfo">
      <div className="container">
        <motion.div 
          className="footer-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, threshold: 0.1 }}
        >
          {/* Brand Section */}
          <motion.div 
            className="footer-section footer-brand"
            variants={itemVariants}
          >
            <div className="brand-logo">
              <div className="logo">
                <span>BoB</span>
              </div>
              <h3>Battle of Bytes</h3>
            </div>
            <p className="brand-description">
              Empowering the next generation of programmers through competitive events, 
              innovative auctions, and community building. Join us in celebrating 
              the art of coding and algorithmic thinking.
            </p>
            <div className="brand-stats">
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Participants</span>
              </div>
              <div className="stat">
                <span className="stat-number">12</span>
                <span className="stat-label">Teams</span>
              </div>
              <div className="stat">
                <span className="stat-number">72hrs</span>
                <span className="stat-label">Event Duration</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            className="footer-section"
            variants={itemVariants}
          >
            <h3>Quick Links</h3>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="footer-link"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Event Info */}
          <motion.div 
            className="footer-section"
            variants={itemVariants}
          >
            <h3>Event Information</h3>
            <div className="event-details">
              <div className="detail-item">
                <span className="detail-icon">📅</span>
                <div className="detail-text">
                  <span className="detail-label">Event Date</span>
                  <span className="detail-value">March 15-17, 2024</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">📍</span>
                <div className="detail-text">
                  <span className="detail-label">Location</span>
                  <span className="detail-value">Virtual & On-Campus</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🏆</span>
                <div className="detail-text">
                  <span className="detail-label">Format</span>
                  <span className="detail-value">English Auction</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">💰</span>
                <div className="detail-text">
                  <span className="detail-label">Total Bids</span>
                  <span className="detail-value">$25,000+</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Connect Section */}
          <motion.div 
            className="footer-section"
            variants={itemVariants}
          >
            <h3>Connect With Us</h3>
            <p className="connect-description">
              Stay updated with the latest news, events, and opportunities 
              in the competitive programming community.
            </p>
            <div className="social-links">
              {socialLinks.map((social) => (
                <motion.button
                  key={social.name}
                  className="social-link"
                  onClick={() => handleLinkClick(social.href)}
                  aria-label={social.ariaLabel}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="social-icon">{social.icon}</span>
                  <span className="social-name">{social.name}</span>
                </motion.button>
              ))}
            </div>
            
            {/* Newsletter Signup */}
            <div className="newsletter-signup">
              <h4>Stay Updated</h4>
              <div className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="newsletter-input"
                  aria-label="Email for newsletter"
                />
                <motion.button
                  className="newsletter-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer Bottom */}
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; {currentYear} Battle of Bytes Auction Event. All rights reserved.</p>
              <p className="made-with-love">
                Made with <span className="heart">❤️</span> by the Battle of Bytes Team
              </p>
            </div>
            
            <div className="footer-bottom-links">
              <button className="footer-bottom-link">Privacy Policy</button>
              <button className="footer-bottom-link">Terms of Service</button>
              <button className="footer-bottom-link">Code of Conduct</button>
            </div>
            
            <motion.button
              className="back-to-top"
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Back to top"
            >
              <span className="back-to-top-icon">↑</span>
              <span className="back-to-top-text">Back to Top</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Footer Background Pattern */}
      <div className="footer-pattern">
        <div className="pattern-element pattern-1"></div>
        <div className="pattern-element pattern-2"></div>
        <div className="pattern-element pattern-3"></div>
      </div>
    </footer>
  );
};

export default Footer;
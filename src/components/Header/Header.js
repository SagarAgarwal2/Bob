import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const navigationItems = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about-event', label: 'About Event', href: '#about-event' },
    { id: 'participants', label: 'Participants', href: '#participants' },
    { id: 'gallery', label: 'Gallery', href: '#gallery' },
    { id: 'auction', label: 'Live Auction', href: '#auction' },
    { id: 'polls', label: 'Team Polls', href: '#polls' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Update scroll progress
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);

      // Update active section
      const sections = navigationItems.map(item => document.getElementById(item.id)).filter(Boolean);
      let currentSection = 'home';

      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
    closeMenu();
  };

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div className="scroll-indicator">
        <motion.div 
          className="scroll-progress"
          style={{ width: `${scrollProgress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      <header className="header" role="banner">
        <nav className="navbar" role="navigation" aria-label="Main navigation">
          <div className="nav-container">
            {/* Brand/Logo */}
            <motion.div 
              className="nav-brand"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="logo">
                <img 
                  src="/assets/IMG_8473.PNG" 
                  alt="Battle of Bytes Logo" 
                  className="logo-image"
                />
              </div>
              <span className="brand-text">Battle of Bytes</span>
            </motion.div>

            {/* Mobile Menu Toggle */}
            <button 
              className="nav-toggle"
              onClick={toggleMenu}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              <motion.span 
                className="hamburger-line"
                animate={{
                  rotate: isMenuOpen ? 45 : 0,
                  y: isMenuOpen ? 6 : 0
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span 
                className="hamburger-line"
                animate={{
                  opacity: isMenuOpen ? 0 : 1
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span 
                className="hamburger-line"
                animate={{
                  rotate: isMenuOpen ? -45 : 0,
                  y: isMenuOpen ? -6 : 0
                }}
                transition={{ duration: 0.2 }}
              />
            </button>

            {/* Navigation Menu */}
            <AnimatePresence>
              {(isMenuOpen || window.innerWidth >= 768) && (
                <motion.ul 
                  className={`nav-menu ${isMenuOpen ? 'active' : ''}`}
                  role="menubar"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {navigationItems.map((item, index) => (
                    <motion.li 
                      key={item.id}
                      className="nav-item"
                      role="none"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <button
                        className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                        role="menuitem"
                        onClick={() => handleNavClick(item.href)}
                      >
                        {item.label}
                      </button>
                    </motion.li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="nav-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
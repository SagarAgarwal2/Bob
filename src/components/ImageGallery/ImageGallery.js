import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import './ImageGallery.css';

const ImageGallery = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const galleryImages = [
    {
      id: 1,
      src: "/assets/champions-2023-trophy.jpg",
      alt: "Champions 2023 Trophy",
      category: "celebrations"
    },
    {
      id: 2,
      src: "/assets/DSC03844.JPG",
      alt: "Champions Trophy",
      category: "event-atmosphere"
    },
    {
      id: 3,
      src: "/assets/IMG_8473.PNG",
      alt: "Event moment",
      category: "auction-moments"
    },
    {
      id: 4,
      src: "/assets/WhatsApp Image 2025-11-01 at 16.24.04_4950d957.jpg",
      alt: "Event participants",
      category: "event-atmosphere"
    },
    {
      id: 5,
      src: "/assets/WhatsApp Image 2025-11-01 at 16.25.28_cae3b9b3.jpg",
      alt: "Auction activity",
      category: "auction-moments"
    },
    {
      id: 6,
      src: "/assets/WhatsApp Image 2025-11-01 at 16.25.40_3a6a4d75.jpg",
      alt: "Event venue",
      category: "venue"
    },
    {
      id: 7,
      src: "/assets/WhatsApp Image 2025-11-01 at 16.26.05_8fe1e96a.jpg",
      alt: "Auction proceedings",
      category: "auction-moments"
    },
    {
      id: 8,
      src: "/assets/WhatsApp Image 2025-11-01 at 16.57.06_fc2c6459.jpg",
      alt: "Event highlights",
      category: "event-atmosphere"
    },
    {
      id: 9,
      src: "/assets/WhatsApp Image 2025-11-01 at 16.57.29_99ee4743.jpg",
      alt: "Team interactions",
      category: "event-atmosphere"
    },
    {
      id: 10,
      src: "/assets/WhatsApp Image 2025-11-01 at 16.57.44_03157dc1.jpg",
      alt: "Event conclusion",
      category: "celebrations"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'auction-moments', label: 'Auction Moments' },
    { id: 'event-atmosphere', label: 'Event Atmosphere' },
    { id: 'celebrations', label: 'Celebrations' },
    { id: 'venue', label: 'Venue' },
    { id: 'technology', label: 'Technology' }
  ];

  const filteredImages = galleryImages.filter(image =>
    activeFilter === 'all' || image.category === activeFilter
  );

  const openLightbox = useCallback((image, index) => {
    setLightboxImage(image);
    setCurrentImageIndex(index);
    setIsLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
    setLightboxImage(null);
    document.body.style.overflow = '';
  }, []);

  const navigateImage = useCallback((direction) => {
    const newIndex = direction === 'next'
      ? (currentImageIndex + 1) % filteredImages.length
      : (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;

    setCurrentImageIndex(newIndex);
    setLightboxImage(filteredImages[newIndex]);
  }, [currentImageIndex, filteredImages]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isLightboxOpen) return;

      switch (e.key) {
        case 'Escape':
          closeLightbox();
          break;
        case 'ArrowLeft':
          navigateImage('prev');
          break;
        case 'ArrowRight':
          navigateImage('next');
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, closeLightbox, navigateImage]);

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

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="gallery" className="image-gallery-section section" aria-labelledby="gallery-title" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2
            id="gallery-title"
            className="section-title"
            variants={itemVariants}
          >
            Event Gallery
          </motion.h2>

          <motion.p
            className="section-description"
            variants={itemVariants}
          >
            Relive the excitement of the Battle of Bytes Auction through our photo gallery
          </motion.p>

          {/* Gallery Filters */}
          <motion.div
            className="gallery-filters"
            variants={itemVariants}
          >
            {categories.map(category => (
              <button
                key={category.id}
                className={`gallery-filter-btn ${activeFilter === category.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          {/* Image Grid */}
          <motion.div
            className="image-gallery-grid"
            layout
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  className="gallery-item"
                  variants={imageVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  layout
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => openLightbox(image, index)}
                >
                  <div className="gallery-image-container">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="gallery-image"
                      onError={(e) => {
                        const placeholderUrl = `https://via.placeholder.com/400x300/${image.category === 'auction-moments' ? '1a1a2e' : '16213e'}/ffffff?text=${encodeURIComponent(image.caption.split(' ').slice(0, 2).join(' '))}`;
                        e.target.src = placeholderUrl;
                      }}
                    />
                    <div className="gallery-item-overlay">
                      <div className="gallery-item-info">
                        <p>{image.caption}</p>
                        <button className="btn-view-fullsize">
                          <span>🔍</span> View Full Size
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <motion.div
              className="no-images"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p>No images found in this category.</p>
              <button
                className="btn btn-secondary"
                onClick={() => setActiveFilter('all')}
              >
                View All Photos
              </button>
            </motion.div>
          )}

          {/* Load More Button */}
          <motion.div
            className="gallery-load-more"
            variants={itemVariants}
          >
            <button className="btn btn-secondary">
              Load More Images
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && lightboxImage && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="lightbox-overlay" onClick={closeLightbox}></div>

            <motion.div
              className="lightbox-content"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="lightbox-close"
                onClick={closeLightbox}
                aria-label="Close lightbox"
              >
                ×
              </button>

              {filteredImages.length > 1 && (
                <>
                  <button
                    className="lightbox-prev"
                    onClick={() => navigateImage('prev')}
                    aria-label="Previous image"
                  >
                    ‹
                  </button>
                  <button
                    className="lightbox-next"
                    onClick={() => navigateImage('next')}
                    aria-label="Next image"
                  >
                    ›
                  </button>
                </>
              )}

              <div className="lightbox-image-container">
                <motion.img
                  key={lightboxImage.id}
                  className="lightbox-image"
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  onError={(e) => {
                    const placeholderUrl = `https://via.placeholder.com/800x600/1a1a2e/ffffff?text=${encodeURIComponent(lightboxImage.caption)}`;
                    e.target.src = placeholderUrl;
                  }}
                />
              </div>

              <div className="lightbox-info">
                <div className="lightbox-caption">{lightboxImage.caption}</div>
                <div className="lightbox-counter">
                  {currentImageIndex + 1} / {filteredImages.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ImageGallery;
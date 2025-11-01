import { motion } from 'framer-motion';
import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { useInView } from 'react-intersection-observer';
import './ContactSection.css';

const ContactSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const facultyCoordinators = [
    {
      id: 1,
      name: "Dr. Piyush Gupta",
      role: "Faculty Coordinator",
      description: "Academic oversight and institutional support",
      email: "piyush.gupta@university.edu"
    },
    {
      id: 2,
      name: "Mr. Santosh Kumar Sharma",
      role: "Faculty Coordinator",
      description: "Event supervision and academic guidance",
      email: "santosh.sharma@university.edu"
    }
  ];

  const seniorCoordinators = [
    {
      id: 1,
      name: "Harpreet Singh",
      role: "Senior Coordinator",
      phone: "8384900013",
      description: "Event management and coordination"
    },
    {
      id: 2,
      name: "Sanchi Malhotra",
      role: "Senior Coordinator", 
      phone: "7300016373",
      description: "Logistics and participant coordination"
    }
  ];

  const studentCoordinators = [
    {
      id: 1,
      name: "Ashank Agrawal",
      role: "Student Coordinator",
      phone: "8209789396",
      description: "Student liaison and event support"
    },
    {
      id: 2,
      name: "Hiya Arya",
      role: "Student Coordinator",
      phone: "9664006534",
      description: "Registration and participant assistance"
    },
    {
      id: 3,
      name: "Manalika Agarwal",
      role: "Student Coordinator",
      phone: "9875101571",
      description: "Technical support and coordination"
    },
    {
      id: 4,
      name: "Sarthak Sinha",
      role: "Student Coordinator",
      phone: "6376353389",
      description: "Event logistics and management"
    },
    {
      id: 5,
      name: "Somya Upadhyay",
      role: "Student Coordinator",
      phone: "9358164038",
      description: "Communication and outreach"
    }
  ];



  const validateForm = useCallback(() => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (formData.subject.trim().length < 5) {
      newErrors.subject = 'Subject must be at least 5 characters';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }, [errors]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // In a real application, you would send the data to your backend
      console.log('Form submitted:', formData);

      toast.success('Your message has been sent successfully! We\'ll get back to you soon.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setErrors({});

    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm]);

  const getInitials = (name) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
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

  return (
    <section id="contact" className="contact-section section" aria-labelledby="contact-title" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2 
            id="contact-title" 
            className="section-title"
            variants={itemVariants}
          >
            Contact & Enquiries
          </motion.h2>

          <motion.p 
            className="section-description"
            variants={itemVariants}
          >
            Have questions about the Battle of Bytes Auction Event? Get in touch with us!
          </motion.p>

          <div className="contact-content">
            {/* Contact Form */}
            <motion.div 
              className="contact-form-section"
              variants={itemVariants}
            >
              <div className="form-header">
                <h3>Send us a Message</h3>
                <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`form-input ${errors.name ? 'error' : ''}`}
                      placeholder="Enter your full name"
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <span id="name-error" className="error-message" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      placeholder="Enter your email address"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <span id="email-error" className="error-message" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`form-input ${errors.subject ? 'error' : ''}`}
                    placeholder="What is this regarding?"
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  />
                  {errors.subject && (
                    <span id="subject-error" className="error-message" role="alert">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`form-textarea ${errors.message ? 'error' : ''}`}
                    placeholder="Tell us more about your enquiry..."
                    rows="6"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <span id="message-error" className="error-message" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <motion.button
                  type="submit"
                  className="submit-btn"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <span className="loading-spinner"></span>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <span className="btn-icon">📧</span>
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div 
              className="contact-info-section"
              variants={itemVariants}
            >
              {/* Faculty Coordinators */}
              <div className="info-group">
                <h3>Faculty Coordinators</h3>
                <div className="coordinators-list">
                  {facultyCoordinators.map(coordinator => (
                    <div key={coordinator.id} className="coordinator-card">
                      <div className="coordinator-image">
                        <div className="coordinator-placeholder">
                          👤
                        </div>
                      </div>
                      <div className="coordinator-info">
                        <h4>{coordinator.name}</h4>
                        <p className="coordinator-role">{coordinator.role}</p>
                        <p className="coordinator-description">{coordinator.description}</p>
                        <a href={`mailto:${coordinator.email}`} className="coordinator-email">
                          {coordinator.email}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Senior Coordinators */}
              <div className="info-group">
                <h3>Senior Coordinators</h3>
                <div className="coordinators-list">
                  {seniorCoordinators.map(coordinator => (
                    <div key={coordinator.id} className="coordinator-card">
                      <div className="coordinator-image">
                        <div className="coordinator-placeholder">
                          👤
                        </div>
                      </div>
                      <div className="coordinator-info">
                        <h4>{coordinator.name}</h4>
                        <p className="coordinator-role">{coordinator.role}</p>
                        <p className="coordinator-description">{coordinator.description}</p>
                        <a href={`tel:${coordinator.phone}`} className="coordinator-email">
                          📞 {coordinator.phone}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Student Coordinators - Full Width Section */}
            <motion.div 
              className="student-coordinators-section"
              variants={itemVariants}
            >
              <div className="info-group">
                <h3>Student Coordinators</h3>
                <div className="coordinators-list">
                  {studentCoordinators.map(coordinator => (
                    <div key={coordinator.id} className="coordinator-card">
                      <div className="coordinator-image">
                        <div className="coordinator-placeholder">
                          👤
                        </div>
                      </div>
                      <div className="coordinator-info">
                        <h4>{coordinator.name}</h4>
                        <p className="coordinator-role">{coordinator.role}</p>
                        <p className="coordinator-description">{coordinator.description}</p>
                        <a href={`tel:${coordinator.phone}`} className="coordinator-email">
                          📞 {coordinator.phone}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
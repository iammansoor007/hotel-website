import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiUsers, FiPlus, FiMinus, FiWifi, FiCoffee, FiDroplet, FiStar, FiMapPin, FiHeart, FiSun, FiMoon } from 'react-icons/fi';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './Hero.css';

const Hero = () => {
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    // Check user's preferred color scheme
    if (typeof window !== 'undefined') {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Form state
  const [checkInDate, setCheckInDate] = useState(new Date());
  const [checkOutDate, setCheckOutDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow;
  });
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState('Deluxe');
  const [activeField, setActiveField] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileFormOpen, setMobileFormOpen] = useState(false);
  const [backgroundLoaded, setBackgroundLoaded] = useState(false);

  // Floating elements configuration
  const [floatingElements] = useState([
    { id: 1, icon: <FiStar />, x: 15, y: 20, delay: 0.5 },
    { id: 2, icon: <FiHeart />, x: 85, y: 30, delay: 1 },
    { id: 3, icon: <FiStar />, x: 50, y: 80, delay: 1.5 }
  ]);

  // Check mobile viewport
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Apply dark mode class to body
  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : 'light-mode';
  }, [darkMode]);

  // Simulate background loading
  useEffect(() => {
    const timer = setTimeout(() => setBackgroundLoaded(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Handle guest count changes
  const handleGuestChange = (change) => {
    setGuests(prev => {
      const newValue = prev + change;
      return newValue < 1 ? 1 : newValue > 10 ? 10 : newValue;
    });
  };

  // Toggle theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // Animation variants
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

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 1, 0.5, 1]
      }
    }
  };

  const buttonHover = {
    scale: 1.03,
    transition: { type: 'spring', stiffness: 400, damping: 10 }
  };

  const buttonTap = {
    scale: 0.98
  };

  const floatingVariants = {
    float: {
      y: [0, -15, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: props => props.delay
      }
    }
  };

  return (
    <section className={`hero ${darkMode ? 'dark' : 'light'}`}>
      {/* Theme Toggle Button */}
      <motion.button
        className="theme-toggle"
        onClick={toggleTheme}
        whileHover={buttonHover}
        whileTap={buttonTap}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {darkMode ? <FiSun /> : <FiMoon />}
      </motion.button>

      {/* Parallax background with overlay */}
      <div className="hero-background">
        <AnimatePresence>
          {!backgroundLoaded && (
            <motion.div
              className="hero-background-skeleton"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          )}
        </AnimatePresence>
        <motion.div
          className="hero-background-image"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{
            opacity: backgroundLoaded ? 1 : 0,
            scale: backgroundLoaded ? 1 : 1.1
          }}
          transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
        />
        <div className="hero-background-overlay" />
      </div>

      {/* Floating decorative elements */}
      {floatingElements.map((element) => (
        <motion.div
          key={element.id}
          className="hero-floating-element"
          style={{ left: `${element.x}%`, top: `${element.y}%` }}
          variants={floatingVariants}
          initial="float"
          animate="float"
          custom={{ delay: element.delay }}
        >
          {element.icon}
        </motion.div>
      ))}

      {/* Content */}
      <div className="hero-content">
        <motion.div
          className="hero-content-inner"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Headings */}
          <motion.div variants={itemVariants}>
            <h1 className="hero-title">
              Experience <span className="hero-title-highlight">Luxury</span> Redefined
            </h1>
            <motion.p
              className="hero-subtitle"
              variants={itemVariants}
            >
              Discover unparalleled comfort and exquisite service at our award-winning 5-star resort
            </motion.p>
          </motion.div>

          {/* Booking Form - Desktop */}
          {!isMobile && (
            <motion.div
              className="hero-form"
              variants={itemVariants}
            >
              <div className="hero-form-grid">
                {/* Check-in Date */}
                <div className="hero-form-field">
                  <label
                    htmlFor="checkin"
                    className={`hero-form-label ${activeField === 'checkin' || checkInDate ? 'hero-form-label-active' : ''}`}
                  >
                    Check-in
                  </label>
                  <div className="hero-form-input-container">
                    <FiCalendar className="hero-form-icon" />
                    <DatePicker
                      id="checkin"
                      selected={checkInDate}
                      onChange={(date) => setCheckInDate(date)}
                      minDate={new Date()}
                      className="hero-form-input"
                      onFocus={() => setActiveField('checkin')}
                      onBlur={() => setActiveField(null)}
                    />
                  </div>
                </div>

                {/* Check-out Date */}
                <div className="hero-form-field">
                  <label
                    htmlFor="checkout"
                    className={`hero-form-label ${activeField === 'checkout' || checkOutDate ? 'hero-form-label-active' : ''}`}
                  >
                    Check-out
                  </label>
                  <div className="hero-form-input-container">
                    <FiCalendar className="hero-form-icon" />
                    <DatePicker
                      id="checkout"
                      selected={checkOutDate}
                      onChange={(date) => setCheckOutDate(date)}
                      minDate={checkInDate}
                      className="hero-form-input"
                      onFocus={() => setActiveField('checkout')}
                      onBlur={() => setActiveField(null)}
                    />
                  </div>
                </div>

                {/* Guests */}
                <div className="hero-form-field">
                  <label
                    htmlFor="guests"
                    className={`hero-form-label ${activeField === 'guests' || guests > 0 ? 'hero-form-label-active' : ''}`}
                  >
                    Guests
                  </label>
                  <div className="hero-form-guest-selector">
                    <FiUsers className="hero-form-icon" />
                    <button
                      className="hero-form-guest-button"
                      onClick={() => handleGuestChange(-1)}
                      aria-label="Decrease guest count"
                    >
                      <FiMinus />
                    </button>
                    <span className="hero-form-guest-count">{guests}</span>
                    <button
                      className="hero-form-guest-button"
                      onClick={() => handleGuestChange(1)}
                      aria-label="Increase guest count"
                    >
                      <FiPlus />
                    </button>
                  </div>
                </div>

                {/* Room Type */}
                <div className="hero-form-field">
                  <label
                    htmlFor="roomType"
                    className={`hero-form-label ${activeField === 'roomType' || roomType ? 'hero-form-label-active' : ''}`}
                  >
                    Room Type
                  </label>
                  <div className="hero-form-select-container">
                    <select
                      id="roomType"
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                      className="hero-form-select"
                      onFocus={() => setActiveField('roomType')}
                      onBlur={() => setActiveField(null)}
                    >
                      <option value="Standard">Standard</option>
                      <option value="Deluxe">Deluxe</option>
                      <option value="Suite">Suite</option>
                      <option value="Presidential">Presidential</option>
                    </select>
                    <div className="hero-form-select-arrow">
                      <svg className="hero-form-select-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="hero-form-buttons">
                <motion.button
                  className="hero-primary-button"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                >
                  Check Availability
                </motion.button>
                <motion.button
                  className="hero-secondary-button"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                >
                  Explore Rooms
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Mobile Trigger Button */}
          {isMobile && (
            <motion.div
              className="hero-mobile-trigger"
              variants={itemVariants}
            >
              <motion.button
                className="hero-mobile-trigger-button"
                whileHover={buttonHover}
                whileTap={buttonTap}
                onClick={() => setMobileFormOpen(true)}
              >
                Book Your Stay
              </motion.button>
            </motion.div>
          )}

          {/* Mobile Form Bottom Sheet */}
          <AnimatePresence>
            {isMobile && mobileFormOpen && (
              <>
                <motion.div
                  className="hero-mobile-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setMobileFormOpen(false)}
                />
                <motion.div
                  className="hero-mobile-form"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 30 }}
                >
                  <div className="hero-mobile-form-header">
                    <h3 className="hero-mobile-form-title">Book Your Stay</h3>
                    <button
                      onClick={() => setMobileFormOpen(false)}
                      className="hero-mobile-form-close"
                      aria-label="Close booking form"
                    >
                      <svg className="hero-mobile-form-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="hero-mobile-form-fields">
                    {/* Check-in Date */}
                    <div className="hero-mobile-form-field">
                      <label
                        htmlFor="mobile-checkin"
                        className={`hero-mobile-form-label ${activeField === 'mobile-checkin' || checkInDate ? 'hero-mobile-form-label-active' : ''}`}
                      >
                        Check-in
                      </label>
                      <div className="hero-mobile-form-input-container">
                        <FiCalendar className="hero-mobile-form-icon" />
                        <DatePicker
                          id="mobile-checkin"
                          selected={checkInDate}
                          onChange={(date) => setCheckInDate(date)}
                          minDate={new Date()}
                          className="hero-mobile-form-input"
                          onFocus={() => setActiveField('mobile-checkin')}
                          onBlur={() => setActiveField(null)}
                        />
                      </div>
                    </div>

                    {/* Check-out Date */}
                    <div className="hero-mobile-form-field">
                      <label
                        htmlFor="mobile-checkout"
                        className={`hero-mobile-form-label ${activeField === 'mobile-checkout' || checkOutDate ? 'hero-mobile-form-label-active' : ''}`}
                      >
                        Check-out
                      </label>
                      <div className="hero-mobile-form-input-container">
                        <FiCalendar className="hero-mobile-form-icon" />
                        <DatePicker
                          id="mobile-checkout"
                          selected={checkOutDate}
                          onChange={(date) => setCheckOutDate(date)}
                          minDate={checkInDate}
                          className="hero-mobile-form-input"
                          onFocus={() => setActiveField('mobile-checkout')}
                          onBlur={() => setActiveField(null)}
                        />
                      </div>
                    </div>

                    {/* Guests */}
                    <div className="hero-mobile-form-field">
                      <label
                        htmlFor="mobile-guests"
                        className={`hero-mobile-form-label ${activeField === 'mobile-guests' || guests > 0 ? 'hero-mobile-form-label-active' : ''}`}
                      >
                        Guests
                      </label>
                      <div className="hero-mobile-form-guest-selector">
                        <FiUsers className="hero-mobile-form-icon" />
                        <button
                          className="hero-mobile-form-guest-button"
                          onClick={() => handleGuestChange(-1)}
                          aria-label="Decrease guest count"
                        >
                          <FiMinus />
                        </button>
                        <span className="hero-mobile-form-guest-count">{guests}</span>
                        <button
                          className="hero-mobile-form-guest-button"
                          onClick={() => handleGuestChange(1)}
                          aria-label="Increase guest count"
                        >
                          <FiPlus />
                        </button>
                      </div>
                    </div>

                    {/* Room Type */}
                    <div className="hero-mobile-form-field">
                      <label
                        htmlFor="mobile-roomType"
                        className={`hero-mobile-form-label ${activeField === 'mobile-roomType' || roomType ? 'hero-mobile-form-label-active' : ''}`}
                      >
                        Room Type
                      </label>
                      <div className="hero-mobile-form-select-container">
                        <select
                          id="mobile-roomType"
                          value={roomType}
                          onChange={(e) => setRoomType(e.target.value)}
                          className="hero-mobile-form-select"
                          onFocus={() => setActiveField('mobile-roomType')}
                          onBlur={() => setActiveField(null)}
                        >
                          <option value="Standard">Standard</option>
                          <option value="Deluxe">Deluxe</option>
                          <option value="Suite">Suite</option>
                          <option value="Presidential">Presidential</option>
                        </select>
                        <div className="hero-mobile-form-select-arrow">
                          <svg className="hero-mobile-form-select-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="hero-mobile-form-action-buttons">
                    <motion.button
                      className="hero-mobile-form-primary-button"
                      whileHover={buttonHover}
                      whileTap={buttonTap}
                    >
                      Check Availability
                    </motion.button>
                    <button
                      className="hero-mobile-form-secondary-button"
                    >
                      View Room Options
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Features Badges */}
          <motion.div
            className="hero-features"
            variants={itemVariants}
          >
            <div className="hero-feature-badge">
              <FiWifi className="hero-feature-icon" />
              <span className="hero-feature-text">Free WiFi</span>
            </div>
            <div className="hero-feature-badge">
              <FiCoffee className="hero-feature-icon" />
              <span className="hero-feature-text">Breakfast</span>
            </div>
            <div className="hero-feature-badge">
              <FiDroplet className="hero-feature-icon" />
              <span className="hero-feature-text">Pool</span>
            </div>
            <div className="hero-feature-badge">
              <FiStar className="hero-feature-icon" />
              <span className="hero-feature-text">5-Star Service</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Section */}

    </section>
  );
};

export default Hero;
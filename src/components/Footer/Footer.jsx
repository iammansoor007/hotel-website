import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaArrowUp,
  FaLinkedinIn,
  FaYoutube
} from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import Button from '../Button/Button';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isHovering, setIsHovering] = useState(null);

  const links = [
    {
      title: 'Quick Links',
      items: [
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
        { name: 'FAQ', path: '/faq' },
        { name: 'Careers', path: '/careers' },
        { name: 'Press', path: '/press' }
      ],
    },
    {
      title: 'Rooms',
      items: [
        { name: 'Deluxe Suite', path: '/rooms/deluxe' },
        { name: 'Executive Suite', path: '/rooms/executive' },
        { name: 'Presidential Suite', path: '/rooms/presidential' },
        { name: 'Family Rooms', path: '/rooms/family' },
        { name: 'Accessible Rooms', path: '/rooms/accessible' }
      ],
    },
    {
      title: 'Experience',
      items: [
        { name: 'Restaurants', path: '/dining' },
        { name: 'Spa & Wellness', path: '/spa' },
        { name: 'Events', path: '/events' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Local Guide', path: '/local-guide' }
      ],
    },
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, url: '#', label: 'Facebook' },
    { icon: <FaInstagram />, url: '#', label: 'Instagram' },
    { icon: <FaTwitter />, url: '#', label: 'Twitter' },
    { icon: <FaLinkedinIn />, url: '#', label: 'LinkedIn' },
    { icon: <FaYoutube />, url: '#', label: 'YouTube' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 1, 0.5, 1],
      },
    },
  };

  const linkHoverVariants = {
    hover: {
      x: 5,
      color: 'var(--accent-color)',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 10
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div
          className="footer-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div
            className="footer-info"
            variants={itemVariants}
          >
            <div className="brand-section">
              <h3 className="footer-logo">LUXE<span>HOTEL</span></h3>
              <p className="footer-tagline">
                Where luxury meets comfort. Experience unparalleled hospitality
                with breathtaking views and world-class amenities.
              </p>
            </div>

            <form
              className="newsletter-form"
              onSubmit={handleSubscribe}
            >
              <div className="input-group">
                <MdEmail className="input-icon" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  required
                />
              </div>
              <Button
                variant="primary"
                type="submit"
                aria-label="Subscribe to newsletter"
              >
                Subscribe
              </Button>
            </form>

            <AnimatePresence>
              {isSubscribed && (
                <motion.div
                  className="subscription-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  Thank you for subscribing!
                </motion.div>
              )}
            </AnimatePresence>

            <div className="social-links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  aria-label={social.label}
                  className="social-icon"
                  whileHover={{
                    y: -3,
                    scale: 1.1,
                    color: 'var(--accent-color)'
                  }}
                  whileTap={{ scale: 0.9 }}
                  onMouseEnter={() => setIsHovering(index)}
                  onMouseLeave={() => setIsHovering(null)}
                >
                  {social.icon}
                  {isHovering === index && (
                    <motion.span
                      className="social-tooltip"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {social.label}
                    </motion.span>
                  )}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="footer-navigation"
            variants={itemVariants}
          >
            {links.map((linkGroup, index) => (
              <motion.div
                className="links-column"
                key={index}
                whileHover={{ y: -5 }}
              >
                <h4 className="column-title">{linkGroup.title}</h4>
                <ul className="footer-links-list">
                  {linkGroup.items.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      variants={linkHoverVariants}
                      whileHover="hover"
                    >
                      <a href={item.path}>{item.name}</a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="legal-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/cookies">Cookie Policy</a>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} LuxeHotel Group. All rights reserved.
          </p>
          <div className="payment-methods">
            <span>We accept:</span>
            <div className="payment-icons">
              <img src="/visa.svg" alt="Visa" />
              <img src="/mastercard.svg" alt="Mastercard" />
              <img src="/amex.svg" alt="American Express" />
              <img src="/paypal.svg" alt="PayPal" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        className="scroll-to-top"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FaArrowUp />
      </motion.button>
    </footer>
  );
};

export default Footer;
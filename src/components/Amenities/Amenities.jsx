import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowRight,
  FiWifi,
  FiCoffee,
  FiWatch,
  FiUmbrella,
  FiThermometer
} from 'react-icons/fi';
import {
  MdOutlinePool,
  MdOutlineSpa,
  MdOutlineRestaurant,
  MdOutlineFitnessCenter,
  MdOutlineAcUnit,
  MdOutlineBeachAccess
} from 'react-icons/md';
import {
  IoIosFitness,
  IoMdWine
} from 'react-icons/io';
import Button from '../Button/Button';
import Skeleton from '../Skeleton/Skeleton';
import diningArea from '../../assets/images/dining-area.jpg';
import './Amenities.css';

const Amenities = ({ darkMode = false }) => {
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [visibleCards, setVisibleCards] = useState(6);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const amenities = [
    {
      title: "Gourmet Dining",
      description: "Chef-curated meals with seasonal ingredients",
      icon: <MdOutlineRestaurant size={24} />,
      category: "dining"
    },
    {
      title: "Infinity Pool",
      description: "Heated with panoramic city views",
      icon: <MdOutlinePool size={24} />,
      category: "pool"
    },
    {
      title: "Luxury Spa",
      description: "Full-service treatments & wellness",
      icon: <MdOutlineSpa size={24} />,
      category: "spa"
    },
    {
      title: "Fitness Center",
      description: "24/7 access with premium equipment",
      icon: <IoIosFitness size={24} />,
      category: "fitness"
    },
    {
      title: "High-speed WiFi",
      description: "Fiber-optic throughout property",
      icon: <FiWifi size={20} />,
      category: "tech"
    },
    {
      title: "Concierge",
      description: "24-hour personalized service",
      icon: <FiWatch size={20} />,
      category: "service"
    },
    {
      title: "Beach Access",
      description: "Private beach with amenities",
      icon: <MdOutlineBeachAccess size={20} />,
      category: "outdoor"
    },
    {
      title: "Wine Cellar",
      description: "Curated selection of fine wines",
      icon: <IoMdWine size={20} />,
      category: "dining"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    hover: {
      y: -5,
      transition: {
        duration: 0.3
      }
    }
  };

  const loadMore = () => {
    setVisibleCards(prev => Math.min(prev + 4, amenities.length));
  };

  return (
    <section className={`amenities-section ${darkMode ? 'dark' : ''}`}>
      <div className="amenities-container">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              className="loading-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="skeleton-header">
                <Skeleton width="min(100%, 400px)" height="48px" />
                <Skeleton width="min(100%, 600px)" height="20px" />
              </div>

              <div className="skeleton-grid">
                <div className="skeleton-cards">
                  {[...Array(6)].map((_, i) => (
                    <Skeleton
                      key={i}
                      width="100%"
                      height="120px"
                      borderRadius="12px"
                    />
                  ))}
                </div>
                <Skeleton
                  width="100%"
                  height="100%"
                  borderRadius="16px"
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                className="section-header"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <h2>
                  World-Class Amenities
                </h2>
                <p className="subtitle">
                  Experience unparalleled comfort with our curated selection of luxury amenities.
                </p>
              </motion.div>

              <motion.div
                className="amenities-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
              >
                <motion.div className="amenities-cards">
                  {amenities.slice(0, visibleCards).map((amenity, index) => (
                    <motion.div
                      key={index}
                      className={`amenity-card ${amenity.category} ${hoveredCard === index ? 'hovered' : ''}`}
                      variants={itemVariants}
                      whileHover="hover"
                      onHoverStart={() => setHoveredCard(index)}
                      onHoverEnd={() => setHoveredCard(null)}
                    >
                      <div className="card-icon">
                        {React.cloneElement(amenity.icon, {
                          className: hoveredCard === index ? 'icon-active' : ''
                        })}
                      </div>
                      <div className="card-content">
                        <h3>{amenity.title}</h3>
                        <p>{amenity.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div
                  className="image-container"
                  variants={itemVariants}
                >
                  <div className="image-wrapper">
                    <img
                      src={diningArea}
                      alt="Luxury dining area"
                      loading="lazy"
                      className={darkMode ? 'darken-image' : ''}
                    />
                    <div className="image-overlay" />
                    <Button
                      variant="primary"
                      className="view-more-btn"
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: darkMode ? '#ffffff' : '#000000',
                        color: darkMode ? '#000000' : '#ffffff'
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>View All</span>
                      <FiArrowRight className="btn-icon" />
                    </Button>
                  </div>
                </motion.div>
              </motion.div>

              {visibleCards < amenities.length && (
                <div className="load-more-container">
                  <Button
                    onClick={loadMore}
                    variant="primary"
                    className="load-more-btn"
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: darkMode ? '#ffffff' : '#000000',
                      color: darkMode ? '#000000' : '#ffffff'
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>Show Morel</span>
                    <FiArrowRight className="btn-icon" />
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Amenities;
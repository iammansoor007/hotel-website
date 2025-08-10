import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../Button/Button';
import {
  FiHeart,
  FiSearch,
  FiMapPin,
  FiFilter,
  FiUsers,
  FiHome,
  FiDroplet,
  FiX,
  FiChevronDown,
  FiChevronUp
} from 'react-icons/fi';
import {
  FaHeart,
  FaStar,
  FaRegStar,
  FaSwimmingPool,
  FaWifi,
  FaParking,
  FaSnowflake,
  FaUtensils,
  FaBed,
  FaBath
} from 'react-icons/fa';
import { IoIosArrowForward } from 'react-icons/io';
import { useTheme } from '../../contexts/ThemeContext';
import './Rooms.css';

// Constants
const roomTypes = [
  { id: 'all', name: 'All Rooms', icon: <FaBed /> },
  { id: 'deluxe', name: 'Deluxe', icon: <FaBed /> },
  { id: 'suite', name: 'Suites', icon: <FaBed /> },
  { id: 'penthouse', name: 'Penthouses', icon: <FaBed /> },
  { id: 'ocean', name: 'Ocean View', icon: <FaBed /> },
  { id: 'family', name: 'Family Rooms', icon: <FaBed /> }
];

const amenitiesList = [
  { id: 'wifi', name: 'WiFi', icon: <FaWifi /> },
  { id: 'pool', name: 'Pool', icon: <FaSwimmingPool /> },
  { id: 'parking', name: 'Parking', icon: <FaParking /> },
  { id: 'ac', name: 'Air Conditioning', icon: <FaSnowflake /> },
  { id: 'restaurant', name: 'Restaurant', icon: <FaUtensils /> },
  { id: 'breakfast', name: 'Breakfast', icon: <FaUtensils /> },
  { id: 'gym', name: 'Gym', icon: <FaUtensils /> },
  { id: 'kitchen', name: 'Kitchen', icon: <FaUtensils /> }
];

const roomsData = [
  {
    id: 1,
    title: 'Ocean View Suite',
    type: 'ocean',
    price: 890000,
    discountedPrice: 750000,
    beds: 1,
    baths: 2,
    area: 1750,
    rating: 4.8,
    reviews: 124,
    tags: ['Top Pick', 'Limited Offer'],
    amenities: ['wifi', 'pool', 'ac'],
    location: 'Beachfront',
    image: '/images/ocean-view-suite.jpg'
  },
  {
    id: 2,
    title: 'Mountain Cabin Retreat',
    type: 'cabin',
    price: 520000,
    discountedPrice: 470000,
    beds: 2,
    baths: 1,
    area: 1400,
    rating: 4.5,
    reviews: 87,
    tags: ['Nature Escape', 'Hot Deal'],
    amenities: ['fireplace', 'parking'],
    location: 'Highlands',
    image: '/images/mountain-cabin.jpg'
  },
  {
    id: 3,
    title: 'Luxury City Penthouse',
    type: 'penthouse',
    price: 1250000,
    discountedPrice: 1120000,
    beds: 3,
    baths: 3,
    area: 2200,
    rating: 4.9,
    reviews: 211,
    tags: ['New Listing', 'VIP'],
    amenities: ['wifi', 'elevator', 'gym'],
    location: 'Downtown',
    image: '/images/luxury-penthouse.jpg'
  },
  {
    id: 4,
    title: 'Desert Dome Camp',
    type: 'glamping',
    price: 380000,
    discountedPrice: null,
    beds: 1,
    baths: 1,
    area: 800,
    rating: 4.2,
    reviews: 63,
    tags: ['Unique Stay'],
    amenities: ['ac', 'wifi'],
    location: 'Desert Plains',
    image: '/images/desert-dome.jpg'
  },
  {
    id: 5,
    title: 'Rainforest Jungle Lodge',
    type: 'jungle',
    price: 610000,
    discountedPrice: 580000,
    beds: 2,
    baths: 2,
    area: 1600,
    rating: 4.6,
    reviews: 104,
    tags: ['Eco Stay', 'Popular'],
    amenities: ['breakfast', 'wifi'],
    location: 'Amazon Forest',
    image: '/images/jungle-lodge.jpg'
  },
  {
    id: 6,
    title: 'Cozy City Apartment',
    type: 'apartment',
    price: 420000,
    discountedPrice: 390000,
    beds: 1,
    baths: 1,
    area: 950,
    rating: 4.3,
    reviews: 88,
    tags: ['Budget Friendly'],
    amenities: ['wifi', 'elevator', 'ac'],
    location: 'Urban Core',
    image: '/images/city-apartment.jpg'
  },
  {
    id: 7,
    title: 'Hilltop Heritage Villa',
    type: 'villa',
    price: 980000,
    discountedPrice: 930000,
    beds: 4,
    baths: 3,
    area: 2600,
    rating: 4.7,
    reviews: 134,
    tags: ['Family Favorite', 'Historical'],
    amenities: ['wifi', 'pool', 'kitchen'],
    location: 'Himalayan Foothills',
    image: '/images/heritage-villa.jpg'
  },
  {
    id: 8,
    title: 'Lakeside Boathouse',
    type: 'boathouse',
    price: 670000,
    discountedPrice: 630000,
    beds: 2,
    baths: 2,
    area: 1450,
    rating: 4.4,
    reviews: 92,
    tags: ['Waterfront', 'Peaceful'],
    amenities: ['boat', 'wifi'],
    location: 'Lake Como',
    image: '/images/lakeside-boathouse.jpg'
  },
  {
    id: 9,
    title: 'Modern Smart Studio',
    type: 'studio',
    price: 310000,
    discountedPrice: null,
    beds: 1,
    baths: 1,
    area: 700,
    rating: 4.1,
    reviews: 59,
    tags: ['Smart Home', 'Single Stay'],
    amenities: ['wifi', 'smart-tv', 'ac'],
    location: 'Silicon Valley',
    image: '/images/smart-studio.jpg'
  },
  {
    id: 10,
    title: 'Countryside Farmhouse',
    type: 'farmhouse',
    price: 560000,
    discountedPrice: 520000,
    beds: 3,
    baths: 2,
    area: 2000,
    rating: 4.5,
    reviews: 97,
    tags: ['Nature', 'Private Farm'],
    amenities: ['wifi', 'parking', 'kitchen'],
    location: 'Punjab Fields',
    image: '/images/countryside-farmhouse.jpg'
  }
];


const Rooms = () => {
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 2000000]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [expandedFilter, setExpandedFilter] = useState(null);
  const { darkMode } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const toggleWishlist = (id) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleAmenity = (amenityId) => {
    setSelectedAmenities(prev =>
      prev.includes(amenityId)
        ? prev.filter(id => id !== amenityId)
        : [...prev, amenityId]
    );
  };

  const toggleFilterSection = (section) => {
    setExpandedFilter(expandedFilter === section ? null : section);
  };

  const filteredRooms = roomsData.filter(room => {
    // Search filter
    const matchesSearch =
      room.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    // Room type filter
    const matchesFilter = activeFilter === 'all' || room.type === activeFilter;

    // Price filter
    const roomPrice = room.discountedPrice || room.price;
    const matchesPrice = roomPrice >= priceRange[0] && roomPrice <= priceRange[1];

    // Amenities filter
    const matchesAmenities = selectedAmenities.length === 0 ||
      selectedAmenities.every(amenity => room.amenities.includes(amenity));

    return matchesSearch && matchesFilter && matchesPrice && matchesAmenities;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price).replace('₹', '₹');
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    hover: {
      y: -5,
      transition: { duration: 0.2 }
    }
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      i < Math.floor(rating) ?
        <FaStar key={i} className="star filled" /> :
        <FaRegStar key={i} className="star" />
    ));
  };

  if (loading) {
    return (
      <section className={`rooms-container ${darkMode ? 'dark' : ''}`}>
        <div className="rooms-header">
          <div className="skeleton skeleton-title"></div>
          <div className="skeleton skeleton-subtitle"></div>
        </div>

        <div className="filters-skeleton">
          <div className="skeleton skeleton-filter"></div>
          <div className="skeleton skeleton-filter"></div>
        </div>

        <div className="rooms-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="room-card-skeleton">
              <div className="skeleton skeleton-image"></div>
              <div className="skeleton skeleton-content"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={`rooms-container ${darkMode ? 'dark' : ''}`}>
      <div className="rooms-header">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="gradient-text"
        >
          Discover Your Perfect Stay
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Luxury accommodations with world-class amenities and breathtaking views
        </motion.p>
      </div>

      <div className="rooms-controls">
        <div className="search-container">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search destinations, properties, or amenities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button
              className="clear-search"
              onClick={() => setSearchQuery('')}
            >
              <FiX />
            </button>
          )}
        </div>

        <button
          className={`filter-toggle ${showFilters ? 'active' : ''}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <FiFilter /> {showFilters ? 'Hide Filters' : 'Filters'}
          {selectedAmenities.length > 0 && (
            <span className="filter-badge">{selectedAmenities.length}</span>
          )}
        </button>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            className="advanced-filters"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >


            <div className="filter-section">
              <div
                className="filter-header"
                onClick={() => toggleFilterSection('amenities')}
              >
                <h4>Amenities</h4>
                {expandedFilter === 'amenities' ? <FiChevronUp /> : <FiChevronDown />}
              </div>
              {expandedFilter === 'amenities' && (
                <div className="amenities-grid">
                  {amenitiesList.map((amenity) => (
                    <label
                      key={amenity.id}
                      className={`amenity-checkbox ${selectedAmenities.includes(amenity.id) ? 'selected' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedAmenities.includes(amenity.id)}
                        onChange={() => toggleAmenity(amenity.id)}
                        className="hidden-checkbox"
                      />
                      <span className="amenity-icon">{amenity.icon}</span>
                      <span className="amenity-name">{amenity.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="filter-actions">
              <button
                className="clear-filters"
                onClick={() => {
                  setSelectedAmenities([]);
                  setPriceRange([0, 2000000]);
                }}
              >
                Clear all
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="room-type-filters">
        {roomTypes.map(type => (
          <button
            key={type.id}
            className={`type-filter ${activeFilter === type.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(type.id)}
          >
            <span className="filter-icon">{type.icon}</span>
            {type.name}
          </button>
        ))}
      </div>

      {filteredRooms.length === 0 ? (
        <div className="empty-state">
          <FiSearch className="empty-icon" />
          <h3>No rooms match your criteria</h3>
          <p>Try adjusting your filters or search terms</p>
          <button
            className="reset-filters"
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('all');
              setPriceRange([0, 2000000]);
              setSelectedAmenities([]);
            }}
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <motion.div
          className="rooms-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredRooms.map(room => (
            <motion.article
              key={room.id}
              className="room-card"
              variants={itemVariants}
              whileHover="hover"
            >
              <div className="room-image-container">
                <img
                  src={room.image}
                  loading="lazy"
                  className="room-image"
                  alt={room.title}
                />

                <div className="room-badges">
                  {room.tags.map((tag, index) => (
                    <motion.span
                      key={index}
                      className="room-badge"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                <button
                  className={`wishlist-button ${wishlist.includes(room.id) ? 'active' : ''}`}
                  onClick={() => toggleWishlist(room.id)}
                  aria-label={wishlist.includes(room.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <AnimatePresence mode="wait">
                    {wishlist.includes(room.id) ? (
                      <motion.div
                        key="filled"
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.8 }}
                      >
                        <FaHeart />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="outline"
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.8 }}
                      >
                        <FiHeart />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <div className="room-content">
                <div className="room-header">
                  <h3>{room.title}</h3>
                  <div className="room-location">
                    <FiMapPin />
                    <span>{room.location}</span>
                  </div>
                </div>

                <div className="room-rating">
                  <div className="stars">
                    {renderStars(room.rating)}
                    <span className="rating-value">{room.rating.toFixed(1)}</span>
                  </div>
                  <span className="reviews">({room.reviews} reviews)</span>
                </div>

                <div className="room-details">
                  <span className="detail-item">
                    <FiUsers /> {room.beds} {room.beds > 1 ? 'beds' : 'bed'}
                  </span>
                  <span className="detail-item">
                    <FaBath /> {room.baths} {room.baths > 1 ? 'baths' : 'bath'}
                  </span>
                  <span className="detail-item">
                    <FiHome /> {room.area} sq.ft
                  </span>
                </div>

                <div className="room-footer">
                  <div className="room-price">
                    {room.discountedPrice ? (
                      <>
                        <span className="current-price">{formatPrice(room.discountedPrice)}</span>
                        <span className="original-price">{formatPrice(room.price)}</span>
                      </>
                    ) : (
                      <span className="current-price">{formatPrice(room.price)}</span>
                    )}
                    <span className="price-note">per night</span>
                  </div>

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
                    <span>Book Now</span> <IoIosArrowForward className="btn-icon" />
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      )}
    </section>
  );
};

export default Rooms;
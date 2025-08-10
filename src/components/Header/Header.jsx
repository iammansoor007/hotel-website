import React, { useContext, useState, useEffect } from 'react';
import { FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi';
import { ThemeContext } from '../../contexts/ThemeContext';
import Button from '../Button/Button';
import './Header.css';

const Header = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Suites', href: '#suites' },
    { name: 'Dining', href: '#dining' },
    { name: 'Amenities', href: '#amenities' },
  ];

  return (
    <>
      <header className={`header ${darkMode ? 'dark-mode' : ''} ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <div className="logo-wrapper">
            <h1 className="logo">Elite</h1>
            <p className="logo-subtext">relax, stay</p>
          </div>

          <nav className="desktop-nav">
            <ul>
              {navItems.map((item) => (
                <li key={item.name}>
                  <a href={item.href}>{item.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <Button variant="primary" className="desktop-only">
              Book Now
            </Button>

            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <FiSun className="icon" /> : <FiMoon className="icon" />}
            </button>

            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu className="icon" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div
        className={`sidebar-overlay ${mobileMenuOpen ? 'active' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      <aside
        className={`mobile-sidebar ${darkMode ? 'dark-mode' : ''} ${mobileMenuOpen ? 'active' : ''}`}
      >
        <div className="sidebar-header">
          <button
            className="close-sidebar"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <FiX className="icon" />
          </button>
        </div>

        <nav className="mobile-nav">
          <ul>
            {navItems.map((item) => (
              <li key={`mobile-${item.name}`}>
                <a href={item.href} onClick={() => setMobileMenuOpen(false)}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-actions">
          <Button variant="primary" fullWidth>
            Book Now
          </Button>
        </div>
      </aside>
    </>
  );
};

export default Header;
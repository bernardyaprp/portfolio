import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    backgroundColor: 'rgba(17, 17, 19, 0.85)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #27272A',
    paddingTop: '16px',
    paddingBottom: '16px',
    marginBottom: '30px',
  },
  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
    textDecoration: 'none',
    color: '#FFFFFF',
    letterSpacing: '1px',
    padding: 0,
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '24px',
  },
  cursor: {
    display: 'inline-block',
    marginLeft: '2px',
    fontWeight: '400',
    animation: 'blink 0.8s step-end infinite',
  },
  nav: {
    display: 'flex',
    gap: '12px',
  },
  btn: (isActive, isHovered) => ({
    textTransform: 'uppercase',
    textDecoration: 'none',
    backgroundColor: isActive || isHovered ? '#18181B' : 'transparent',
    border: isActive ? '1px solid #27272A' : '1px solid transparent',
    borderRadius: '6px',
    fontWeight: isActive ? '600' : '500',
    color: isActive || isHovered ? '#FFFFFF' : '#A1A1AA',
    padding: '8px 14px',
    cursor: 'pointer',
    fontSize: '14px',
    letterSpacing: '0.5px',
    transition: 'all 0.2s ease',
  }),
};

const navItems = [
  { label: 'home', path: '/' },
  { label: 'portfolio', path: '/portfolio' },
  { label: 'about', path: '/about' },
  { label: 'contact', path: '/contact' },
];

export default function Navbar({ onResetProject }) {
  const [hoveredTab, setHoveredTab] = useState(null);
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'BERNARD.';

  useEffect(() => {
    let typingTimer;
    const runTypingAnimation = () => {
      let index = 0;
      setDisplayedText('');
      typingTimer = setInterval(() => {
        index += 1;
        setDisplayedText(fullText.slice(0, index));
        if (index >= fullText.length) clearInterval(typingTimer);
      }, 120);
    };

    runTypingAnimation();
    const minuteInterval = setInterval(runTypingAnimation, 60000);

    return () => {
      clearInterval(typingTimer);
      clearInterval(minuteInterval);
    };
  }, []);

  return (
    <header style={styles.header}>
      <style>
        {`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
        `}
      </style>

      <NavLink to="/" style={styles.logo} onClick={onResetProject}>
        <span>{displayedText}</span>
        <span style={styles.cursor}>|</span>
      </NavLink>

      <nav style={styles.nav}>
        {navItems.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onResetProject}
            onMouseEnter={() => setHoveredTab(label)}
            onMouseLeave={() => setHoveredTab(null)}
            style={({ isActive }) => styles.btn(isActive, hoveredTab === label)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

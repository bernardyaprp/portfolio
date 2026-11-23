import React, { useState } from 'react';

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #27272A', // Subtle zinc divider instead of harsh white
    paddingBottom: '16px',
    marginBottom: '30px',
  },
  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#FFFFFF',
    letterSpacing: '1px',
    padding: 0,
  },
  nav: {
    display: 'flex',
    gap: '12px',
  },
  btn: (isActive, isHovered) => ({
    textTransform: 'uppercase',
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

export default function Navbar({ activeTab, onNavClick }) {
  const [hoveredTab, setHoveredTab] = useState(null);

  return (
    <header style={styles.header}>
      <button style={styles.logo} onClick={() => onNavClick('home')}>
        BERNARD.
      </button>
      <nav style={styles.nav}>
        {['home', 'portfolio', 'about', 'contact'].map((tab) => (
          <button
            key={tab}
            onClick={() => onNavClick(tab)}
            onMouseEnter={() => setHoveredTab(tab)}
            onMouseLeave={() => setHoveredTab(null)}
            style={styles.btn(activeTab === tab, hoveredTab === tab)}
          >
            {tab}
          </button>
        ))}
      </nav>
    </header>
  );
}

import React from 'react';

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '2px solid #eee',
    paddingBottom: '15px',
    marginBottom: '30px',
  },
  logo: {
    fontSize: '22px',
    fontWeight: 'bold',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#2e7d32',
  },
  nav: {
    display: 'flex',
    gap: '20px',
  },
  btn: (isActive) => ({
    textTransform: 'uppercase',
    background: 'none',
    borderTop: 'none',
    borderLeft: 'none',
    borderRight: 'none',
    borderBottom: isActive ? '2px solid #2e7d32' : 'none',
    fontWeight: isActive ? 'bold' : 'normal',
    color: isActive ? '#2e7d32' : '#333',
    padding: '6px 10px',
    cursor: 'pointer',
    fontSize: '15px',
  }),
};

export default function Navbar({ activeTab, onNavClick }) {
  return (
    <header style={styles.header}>
      <button style={styles.logo} onClick={() => onNavClick('home')}>
        [YOUR LOGO]
      </button>
      <nav style={styles.nav}>
        {['home', 'portfolio', 'about', 'contact'].map((tab) => (
          <button
            key={tab}
            onClick={() => onNavClick(tab)}
            style={styles.btn(activeTab === tab)}
          >
            {tab}
          </button>
        ))}
      </nav>
    </header>
  );
}

import React, { useState, useEffect } from 'react';

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #27272A',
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
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '24px', // Prevents header height from jumping when text clears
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
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'BERNARD.';

  useEffect(() => {
    let typingTimer;

    const runTypingAnimation = () => {
      let index = 0;
      setDisplayedText(''); // Clear text to restart

      typingTimer = setInterval(() => {
        index += 1;
        setDisplayedText(fullText.slice(0, index));

        if (index >= fullText.length) {
          clearInterval(typingTimer);
        }
      }, 120); // Typing speed (ms per letter)
    };

    // 1. Run immediately on initial mount
    runTypingAnimation();

    // 2. Re-run every 60,000ms (1 minute)
    const minuteInterval = setInterval(runTypingAnimation, 60000);

    // Cleanup timers if component unmounts
    return () => {
      clearInterval(typingTimer);
      clearInterval(minuteInterval);
    };
  }, []);

  return (
    <header style={styles.header}>
      {/* Inline keyframes for the blinking cursor */}
      <style>
        {`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
        `}
      </style>

      <button style={styles.logo} onClick={() => onNavClick('home')}>
        <span>{displayedText}</span>
        <span style={styles.cursor}>|</span>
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

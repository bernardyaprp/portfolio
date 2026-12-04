import React, { useState } from 'react';

const styles = {
  footer: {
    borderTop: '1px solid #27272A',
    marginTop: 60,
    paddingTop: 24,
    paddingBottom: 24,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
  },
  copyright: {
    color: '#A1A1AA',
    fontSize: 13,
    margin: 0,
  },
  iconGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  iconLink: (isHovered) => ({
    color: isHovered ? '#FFFFFF' : '#A1A1AA',
    backgroundColor: isHovered ? '#18181B' : 'transparent',
    border: '1px solid',
    borderColor: isHovered ? '#3F3F46' : 'transparent',
    borderRadius: 8,
    padding: 10,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    textDecoration: 'none',
  }),
};

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/bernardyaprp',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'Carrd',
    url: 'https://dignityvt.carrd.co/',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M14.5 9.5a3.5 3.5 0 1 0 0 5" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [hoveredIcon, setHoveredIcon] = useState(null);

  return (
    <footer style={styles.footer}>
      <p style={styles.copyright}>
        &copy; {new Date().getFullYear()} Bernard Yap. All rights reserved.
      </p>

      <div style={styles.iconGroup}>
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            aria-label={item.name}
            title={item.name}
            onMouseEnter={() => setHoveredIcon(item.name)}
            onMouseLeave={() => setHoveredIcon(null)}
            style={styles.iconLink(hoveredIcon === item.name)}
          >
            {item.icon}
          </a>
        ))}
      </div>
    </footer>
  );
}

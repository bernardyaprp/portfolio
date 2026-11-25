import React from 'react';

const styles = {
  text: { color: '#FFFFFF', lineHeight: 1.6 },
  certGrid: { display: 'flex', gap: 20, flexWrap: 'wrap', marginTop: 15 },
  certCard: {
    border: '1px solid #27272A',
    padding: '15px 20px',
    borderRadius: 8,
    width: 280,
    backgroundColor: '#18181B',
    color: '#FFFFFF',
  },
  certImage: {
    width: '100%',
    height: 'auto',
    borderRadius: 6,
    marginTop: 12,
    display: 'block',
  },
};

const About = () => {
  return (
    <section>
      <h2>About Me</h2>
      <p style={styles.text}>
        I am a developer and creator passionate about full-stack web
        development, interactive game design, and video editing. I enjoy
        building responsive web applications and immersive digital experiences
        that combine clean code with strong visual storytelling. My goal is to
        keep growing as a versatile engineer across both web and game
        technologies.
      </p>

      <h3>Skillset</h3>
      <ul style={styles.text}>
        <li>
          <strong>Full-Stack Web Development:</strong> React, JavaScript, HTML,
          CSS, SQL
        </li>
        <li>
          <strong>Game Development:</strong> 2D, 3D &amp; VR development using
          Unity
        </li>
        <li>
          <strong>Creative &amp; Media:</strong> Video Editing &amp; Motion
          Graphics
        </li>
      </ul>

      <h3>Certifications</h3>
      <div style={styles.certGrid}>
        <div style={styles.certCard}>
          <strong>HackerRank CSS (Basic)</strong>
          <img
            src="/images/css-certificate.png"
            alt="HackerRank CSS (Basic) Certificate"
            style={styles.certImage}
          />
        </div>

        <div style={styles.certCard}>
          <strong>HackerRank JavaScript (Basic)</strong>
          <img
            src="/images/js-certificate.png"
            alt="HackerRank JavaScript (Basic) Certificate"
            style={styles.certImage}
          />
        </div>
      </div>
    </section>
  );
};

export default About;

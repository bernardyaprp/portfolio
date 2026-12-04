import React from 'react';
import iteCert from './images/ITECommScholarship.png';
import ciscoCert from './images/CiscoHardwareBasics.png';
import FadeInSection from './fadein';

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
      <FadeInSection>
        <h2>About Me</h2>
        <p style={styles.text}>
          I am a full-stack web and Unity developer with a strong interest in{' '}
          <strong>Smart City Technology</strong>, particularly in the areas of IoT,
          digital twins, and data visualization. My current hands-on experience
          comes from building web applications (React, SQL) and 2D, 3D, and VR
          games in Unity. Alongside coding, I also enjoy video editing, with the
          goal of building practical digital solutions for smarter spaces in the
          future.
        </p>
      </FadeInSection>

      <FadeInSection delay={100}>
        <h3>Skillset</h3>
        <ul style={styles.text}>
          <li>
            <strong>Full-Stack Web Development:</strong> React, JavaScript, HTML,
            CSS, SQL
          </li>
          <li>
            <strong>Game Development:</strong> 2D, 3D &amp; VR games using Unity
          </li>
          <li>
            <strong>Creative &amp; Media:</strong> Video Editing &amp; Motion
            Graphics
          </li>
        </ul>
      </FadeInSection>

      <FadeInSection delay={150}>
        <h3>Certifications</h3>
      </FadeInSection>

      <div style={styles.certGrid}>
        <FadeInSection delay={100}>
          <div style={styles.certCard}>
            <strong>ITE Communication Scholarship</strong>
            <img
              src={iteCert}
              alt="ITE Communication Scholarship Certificate"
              style={styles.certImage}
            />
          </div>
        </FadeInSection>

        <FadeInSection delay={220}>
          <div style={styles.certCard}>
            <strong>Cisco Hardware Basics</strong>
            <img
              src={ciscoCert}
              alt="Cisco Hardware Basics Certificate"
              style={styles.certImage}
            />
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default About;

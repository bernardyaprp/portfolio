import React, { useState } from 'react';
import iteCert from './images/ITECommScholarship.png';
import ciscoCert from './images/CiscoHardwareBasics.png';
import FadeInSection from './fadein';

const styles = {
  sectionBlock: {
    marginBottom: 42,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 14,
  },
  text: {
    color: '#E4E4E7',
    lineHeight: 1.7,
    fontSize: 15,
    marginTop: 0,
    marginBottom: 14,
  },
  skillBarWrapper: {
    display: 'flex',
    gap: 8,
    marginTop: 18,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  skillTab: (isActive) => ({
    flex: '1 1 160px',
    padding: '12px 16px',
    backgroundColor: isActive ? '#FFFFFF' : '#18181B',
    color: isActive ? '#111113' : '#FFFFFF',
    border: isActive ? '1px solid #FFFFFF' : '1px solid #3F3F46',
    borderRadius: 8,
    fontWeight: 'bold',
    fontSize: 14,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textAlign: 'center',
  }),
  skillDetailBox: {
    backgroundColor: '#18181B',
    border: '1px solid #27272A',
    borderRadius: 8,
    padding: '18px 22px',
    color: '#FFFFFF',
  },
  tagRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  tag: {
    padding: '5px 10px',
    backgroundColor: '#27272A',
    border: '1px solid #3F3F46',
    borderRadius: 5,
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 600,
  },
  certGrid: {
    display: 'flex',
    gap: 20,
    flexWrap: 'wrap',
    marginTop: 15,
  },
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

const SKILL_CATEGORIES = {
  web: {
    label: 'Full-Stack Web (45%)',
    description:
      'Mostly building responsive web apps from database design to the front-end. I really like working on practical stuff, especially anything related to Smart City tech and data visualization.',
    tools: ['React', 'JavaScript', 'HTML & CSS', 'SQL', 'REST APIs'],
  },
  gamedev: {
    label: 'Game & VR Dev (35%)',
    description:
      'Making 2D, 3D, and VR games in Unity. I enjoy figuring out game mechanics, physics, and how to make controls feel smooth for players.',
    tools: ['Unity', 'C# Scripting', '2D & 3D Physics', 'VR Interaction', 'Level Design'],
  },
  video: {
    label: 'Video Editing (20%)',
    description:
      'I only started video editing this year in June, mostly cutting fast-paced highlights, adding SFX, zoom cuts, and animated subtitles.',
    tools: ['DaVinci Resolve', 'Fusion VFX', 'Motion Graphics', 'Audio Mixing & SFX'],
  },
};

const About = () => {
  const [selectedSkill, setSelectedSkill] = useState('web');
  const activeSkillData = SKILL_CATEGORIES[selectedSkill];

  return (
    <section>
      <FadeInSection>
        <div style={styles.sectionBlock}>
          <h2 style={styles.heading}>Hey, I'm Bernard!</h2>
          <p style={styles.text}>
            Born and raised in Singapore, I'm currently a Year 2 student at{' '}
            <strong>Republic Polytechnic's School of Infocomm</strong> studying
            Diploma in Information Technology.
          </p>
          <p style={styles.text}>
            I build full-stack web apps and Unity games, and I'm really
            interested in <strong>Smart City Technology</strong>—things like
            IoT, digital twins, and data visualization. Whether it's fixing a
            bug that's been stuck for hours or building something from scratch, I
            just enjoy making things that actually work and solve problems.
          </p>
        </div>
      </FadeInSection>

      <FadeInSection>
        <div style={styles.sectionBlock}>
          <h3 style={styles.heading}>What are my skills?</h3>
          <p style={styles.text}>
            Click the sections below to see what I usually work with:
          </p>

          <div style={styles.skillBarWrapper}>
            {Object.entries(SKILL_CATEGORIES).map(([key, item]) => (
              <button
                key={key}
                onClick={() => setSelectedSkill(key)}
                style={styles.skillTab(selectedSkill === key)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div style={styles.skillDetailBox}>
            <p style={{ ...styles.text, marginBottom: 0 }}>
              {activeSkillData.description}
            </p>
            <div style={styles.tagRow}>
              {activeSkillData.tools.map((tool) => (
                <span key={tool} style={styles.tag}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection>
        <div style={styles.sectionBlock}>
          <h3 style={styles.heading}>What do I do in my free time?</h3>
          <p style={styles.text}>
            Honestly, in my free time, I edit, I game, and I like exploring
            stuff that isn't taught in school. I only started video editing this
            year in June and picking it up from scratch. It has
            taught me a lot about pacing and timing, while gaming keeps me
            thinking about what makes controls and user experience feel good.
          </p>
        </div>
      </FadeInSection>

      <FadeInSection>
        <div style={styles.sectionBlock}>
          <h3 style={styles.heading}>What am I exploring now?</h3>
          <p style={styles.text}>
            Lately, I've been reading up a lot on <strong>SAP and ERPs</strong>{' '}
            to learn how big enterprise systems work and explore different
            career paths I might want to go into in the future. I also started
            listening to{' '}
            <strong>Stanford's CS229 Machine Learning lectures by Andrew Ng</strong>
            even though I don't fully understand all the math yet, getting a
            grasp of the theory and how ML actually works behind the scenes has
            been really interesting.
          </p>
        </div>
      </FadeInSection>

      <FadeInSection>
        <h3 style={styles.heading}>Certifications</h3>
      </FadeInSection>

      <div style={styles.certGrid}>
        <FadeInSection>
          <div style={styles.certCard}>
            <strong>ITE Communication Scholarship</strong>
            <img
              src={iteCert}
              alt="ITE Communication Scholarship Certificate"
              style={styles.certImage}
            />
          </div>
        </FadeInSection>

        <FadeInSection>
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

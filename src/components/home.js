import React from 'react';
import ShowcaseCard from './showcasecard';

const styles = {
    section: {
        paddingTop: 40,
        paddingBottom: 60,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        alignItems: 'center',
        gap: 48,
        width: '100%',
        boxSizing: 'border-box',
    },
    leftCol: {
        width: '100%',
    },
    eyebrow: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 14px',
        backgroundColor: '#18181B',
        border: '1px solid #27272A',
        borderTop: '1px solid #52525B',
        borderRadius: 999,
        color: '#FFFFFF',
        fontSize: 12,
        letterSpacing: '1px',
        marginBottom: 20,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: '50%',
        backgroundColor: '#FFFFFF',
    },
    title: {
        color: '#FFFFFF',
        fontSize: 48,
        fontWeight: 800,
        letterSpacing: '-1px',
        lineHeight: 1.1,
        marginTop: 0,
        marginBottom: 14,
    },
    tagline: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 500,
        lineHeight: 1.4,
        marginTop: 0,
        marginBottom: 18,
    },
    intro: {
        fontSize: 16,
        lineHeight: 1.65,
        color: '#FFFFFF',
        opacity: 0.8,
        marginBottom: 28,
    },
    ctaBtn: {
        padding: '13px 26px',
        backgroundColor: '#FFFFFF',
        color: '#111113',
        fontWeight: 'bold',
        border: 'none',
        borderRadius: 8,
        cursor: 'pointer',
        fontSize: 15,
        marginBottom: 36,
    },
    statsRow: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 24,
        paddingTop: 22,
        borderTop: '1px solid #27272A',
    },
    statNum: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 700,
        marginBottom: 4,
    },
    statLabel: {
        color: '#52525B',
        fontSize: 12,
        textTransform: 'uppercase',
        letterSpacing: '0.8px',
        fontWeight: 600,
    },
};

const Home = ({ onViewWork }) => {
    return (
        <section style={styles.section}>
            <div style={styles.leftCol}>
                <div style={styles.eyebrow}>
                    <span style={styles.dot} />
                    <span>SINGAPORE • REPUBLIC POLYTECHNIC</span>
                </div>

                <h1 style={styles.title}>Hi, I'm Bernard.</h1>
                <h2 style={styles.tagline}>
                    Full Stack Developer, Game Creator & Video Editor based in Singapore.
                </h2>
                <p style={styles.intro}>
                    I build responsive web applications, interactive 2D/3D/VR games, and engaging video edits. Currently a Year 2 Diploma in Information Technology student at Republic Polytechnic.
                </p>

                <button style={styles.ctaBtn} onClick={onViewWork}>
                    View My Work →
                </button>

                <div style={styles.statsRow}>
                    <div>
                        <div style={styles.statNum}>Full Stack</div>
                        <div style={styles.statLabel}>Web & APIs</div>
                    </div>
                    <div>
                        <div style={styles.statNum}>2D / 3D / VR</div>
                        <div style={styles.statLabel}>Game Dev</div>
                    </div>
                    <div>
                        <div style={styles.statNum}>Motion</div>
                        <div style={styles.statLabel}>Video Editing</div>
                    </div>
                </div>
            </div>

            <ShowcaseCard />
        </section>
    );
};

export default Home;

import React from 'react';
import ShowcaseCard from './showcasecard';

const styles = {
    section: {
        paddingTop: 50,
        paddingBottom: 60,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 48,
        backgroundImage: `
            radial-gradient(circle at 75% 40%, rgba(39, 39, 42, 0.45) 0%, rgba(17, 17, 19, 0) 60%),
            linear-gradient(to right, rgba(39, 39, 42, 0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(39, 39, 42, 0.25) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 40px 40px, 40px 40px',
        borderRadius: 16,
    },
    leftCol: {
        flex: '1 1 440px',
        maxWidth: 550,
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
        fontSize: 54,
        fontWeight: 800,
        letterSpacing: '-1.5px',
        lineHeight: 1.05,
        marginTop: 0,
        marginBottom: 14,
    },
    tagline: {
        color: '#FFFFFF',
        fontSize: 21,
        fontWeight: 500,
        lineHeight: 1.35,
        marginTop: 0,
        marginBottom: 18,
    },
    intro: {
        fontSize: 16,
        lineHeight: 1.65,
        maxWidth: 500,
        color: '#FFFFFF',
        opacity: 0.75,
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
        gap: 28,
        paddingTop: 22,
        borderTop: '1px solid #27272A',
    },
    statNum: {
        color: '#FFFFFF',
        fontSize: 17,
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

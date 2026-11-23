import React, { useState } from 'react';

const SHOWCASE = {
    video: {
        label: '01 / VIDEO EDITING',
        title: 'VTuber Content & Motion Edits',
        caption: 'High-retention stream highlights, expressive kinetic subtitles, and comedic pacing crafted in DaVinci Resolve.',
        tags: ['DaVinci Resolve', 'Fusion VFX', 'Kinetic Subtitles', 'VTuber Clips'],
        youtubeUrl: 'https://youtube.com',
    },
    game: {
        label: '02 / GAME DEV',
        title: '2D, 3D & VR Worlds',
        caption: 'Interactive physics, C# gameplay systems, and immersive VR environments built in Unity.',
        tags: ['Unity', 'C#', 'VR SDK', '3D Level Design'],
        mediaPlaceholder: '▶  GAMEPLAY SHOWREEL / UNITY SCENE',
    },
    web: {
        label: '03 / FULL STACK',
        title: 'Modern Web Applications',
        caption: 'Responsive interfaces, RESTful APIs, and database-driven apps engineered for speed.',
        tags: ['React', 'Node.js', 'JavaScript', 'SQL'],
        mediaPlaceholder: '</>  LIVE WEB APP INTERFACE PREVIEW',
    },
};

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
    // Left Column (Text Description)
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
    // Right Column (Interactive Card)
    card: {
        width: '100%',
        boxSizing: 'border-box',
        backgroundColor: '#18181B',
        border: '1px solid #27272A',
        borderTop: '1px solid #52525B',
        borderRadius: 14,
        padding: 20,
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.6)',
    },
    tabGroup: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
        marginBottom: 16,
    },
    pillTab: (active) => ({
        padding: '6px 12px',
        borderRadius: 6,
        border: active ? '1px solid #52525B' : '1px solid #27272A',
        backgroundColor: active ? '#27272A' : '#111113',
        color: active ? '#FFFFFF' : '#52525B',
        fontSize: 12,
        fontWeight: 700,
        cursor: 'pointer',
    }),
    viewport: {
        height: 220,
        backgroundColor: '#111113',
        border: '1px solid #27272A',
        borderRadius: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 18,
        overflow: 'hidden',
        backgroundImage: 'repeating-linear-gradient(45deg, #111113 0, #111113 10px, #18181B 10px, #18181B 11px)',
    },
    viewportBadge: {
        padding: '10px 16px',
        backgroundColor: '#18181B',
        border: '1px solid #52525B',
        borderRadius: 8,
        color: '#FFFFFF',
        fontSize: 12,
        fontFamily: 'monospace',
    },
    iframe: {
        width: '100%',
        height: '100%',
        border: 'none',
    },
    cardTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 700,
        marginTop: 0,
        marginBottom: 6,
    },
    cardCaption: {
        color: '#FFFFFF',
        opacity: 0.75,
        fontSize: 14,
        lineHeight: 1.5,
        marginBottom: 16,
    },
    tagRow: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
    },
    tag: {
        padding: '4px 10px',
        backgroundColor: '#111113',
        border: '1px solid #27272A',
        borderRadius: 5,
        color: '#FFFFFF',
        fontSize: 12,
        fontFamily: 'monospace',
    },
};

const Home = ({ onViewWork }) => {
    const [selected, setSelected] = useState('video');
    const activeItem = SHOWCASE[selected];

    return (
        <section style={styles.section}>
            {/* Left Side: Text Description */}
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

            {/* Right Side: Interactive Showcase Card */}
            <div style={styles.card}>
                <div style={styles.tabGroup}>
                    {Object.keys(SHOWCASE).map((key) => (
                        <button
                            key={key}
                            onClick={() => setSelected(key)}
                            style={styles.pillTab(selected === key)}
                        >
                            {SHOWCASE[key].label}
                        </button>
                    ))}
                </div>

                <div style={styles.viewport}>
                    {activeItem.youtubeUrl ? (
                        <iframe
                            src={activeItem.youtubeUrl}
                            title={activeItem.title}
                            style={styles.iframe}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    ) : (
                        <div style={styles.viewportBadge}>
                            {activeItem.mediaPlaceholder}
                        </div>
                    )}
                </div>

                <h3 style={styles.cardTitle}>{activeItem.title}</h3>
                <p style={styles.cardCaption}>{activeItem.caption}</p>

                <div style={styles.tagRow}>
                    {activeItem.tags.map((tag) => (
                        <span key={tag} style={styles.tag}>
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Home;

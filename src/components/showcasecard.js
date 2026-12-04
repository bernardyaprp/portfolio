import React, { useState } from 'react';

const SHOWCASE = {
    video: {
        label: 'VIDEO EDITING',
        title: 'VTuber Content & Motion Edits',
        caption: 'High-retention stream highlights, expressive kinetic subtitles, and comedic pacing crafted in DaVinci Resolve.',
        tags: ['DaVinci Resolve', 'Fusion VFX', 'Kinetic Subtitles', 'VTuber Clips'],
        videoUrl: 'https://www.youtube.com/embed/p-0W0RKmumc',
        videoTitle: 'The ONE Item That Solves EVERYTHING In 7 Days To Die!',
    },
    game: {
        label: 'GAME DEV',
        title: '2D, 3D & VR Worlds',
        caption: 'Interactive physics, C# gameplay systems, and immersive VR environments built in Unity.',
        tags: ['Unity', 'C#', 'VR', '3D Level Design'],
        videoUrl: 'https://youtube.com/embed/Ca91FziYCDw',
        videoTitle: '3D Dungeon Top-Down Shooter — Unity Gameplay Demo',
    },
    web: {
        label: 'FULL STACK',
        title: 'Modern Web Applications',
        caption: 'Responsive interfaces, RESTful APIs, and database-driven apps engineered for speed.',
        tags: ['React', 'Node.js', 'JavaScript', 'SQL'],
        mediaPlaceholder: '</>  LIVE WEB APP INTERFACE PREVIEW',
    },
};

const cardStyles = {
    card: {
        flex: '1 1 380px',
        maxWidth: 460,
        backgroundColor: '#18181B',
        border: '1px solid #27272A',
        borderTop: '1px solid #52525B',
        borderRadius: 14,
        padding: 20,
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.6)',
    },
    tabGroup: {
        display: 'flex',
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
        height: 280,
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
    title: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 700,
        marginTop: 0,
        marginBottom: 6,
    },
    caption: {
        color: '#FFFFFF',
        opacity: 0.72,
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

const ShowcaseCard = () => {
    const [selected, setSelected] = useState('video');
    const activeItem = SHOWCASE[selected];

    return (
        <div style={cardStyles.card}>
            <div style={cardStyles.tabGroup}>
                {Object.keys(SHOWCASE).map((key) => (
                    <button
                        key={key}
                        onClick={() => setSelected(key)}
                        style={cardStyles.pillTab(selected === key)}
                    >
                        {SHOWCASE[key].label}
                    </button>
                ))}
            </div>

            <div style={cardStyles.viewport}>
                {activeItem.videoUrl ? (
                    <iframe
                        width="100%"
                        height="100%"
                        src={activeItem.videoUrl}
                        title={activeItem.videoTitle}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                ) : (
                    <div style={cardStyles.viewportBadge}>
                        {activeItem.mediaPlaceholder}
                    </div>
                )}
            </div>

            <h3 style={cardStyles.title}>{activeItem.title}</h3>
            <p style={cardStyles.caption}>{activeItem.caption}</p>

            <div style={cardStyles.tagRow}>
                {activeItem.tags.map((tag) => (
                    <span key={tag} style={cardStyles.tag}>
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default ShowcaseCard;

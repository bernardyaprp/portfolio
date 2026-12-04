import React, { useState } from 'react';
import FadeInSection from './fadein';
import game3D1 from './images/3DGame1.png';
import game3D2 from './images/3DGame2.png';
import game2D1 from './images/2DGame1.png';
import game2D2 from './images/2DGame2.png';
import vrGame1 from './images/VRGame1.png';
import vrGame2 from './images/VRGame2.png';
import vrGame3 from './images/VRGame3.png';

const styles = {
    categorySection: {
        marginBottom: 45,
    },
    categoryTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
        borderBottom: '2px solid #52525B',
        paddingBottom: 8,
        marginBottom: 20,
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 20,
    },
    card: {
        border: '1px solid #FFFFFF',
        borderRadius: 8,
        padding: 22,
        backgroundColor: '#18181B',
        height: '100%',
        boxSizing: 'border-box',
    },
    cardImage: {
        width: '100%',
        aspectRatio: '16 / 9',
        objectFit: 'cover',
        borderRadius: 6,
        marginBottom: 15,
        border: '1px solid #27272A',
        display: 'block',
    },
    detailImage: {
        width: '100%',
        maxHeight: 420,
        objectFit: 'cover',
        borderRadius: 8,
        marginTop: 15,
        marginBottom: 20,
        border: '1px solid #3F3F46',
        display: 'block',
    },
    detailImageGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 16,
        marginTop: 15,
        marginBottom: 20,
    },
    detailGridImage: {
        width: '100%',
        aspectRatio: '16 / 9',
        objectFit: 'cover',
        borderRadius: 8,
        border: '1px solid #3F3F46',
        display: 'block',
    },
    summary: {
        color: '#FFFFFF',
        lineHeight: 1.5,
        marginTop: 0,
        marginBottom: 18,
    },
    caseBtn: {
        padding: '8px 14px',
        backgroundColor: '#FFFFFF',
        color: '#111113',
        fontWeight: 'bold',
        border: 'none',
        borderRadius: 5,
        cursor: 'pointer',
        fontSize: 13,
        transition: 'background-color 0.2s ease',
    },
    caseBtnHovered: {
        backgroundColor: '#A1A1AA',
    },
    stickyBar: {
        position: 'sticky',
        top: 48,
        zIndex: 10,
        backgroundColor: '#111113',
        paddingTop: 10,
        paddingBottom: 12,
        marginBottom: 15,
        borderBottom: '1px solid #27272A',
    },
    backBtn: {
        cursor: 'pointer',
        padding: '8px 14px',
        backgroundColor: '#18181B',
        color: '#FFFFFF',
        border: '1px solid #52525B',
        borderRadius: 5,
        fontSize: 14,
        transition: 'background-color 0.2s ease',
    },
    backBtnHovered: {
        backgroundColor: '#27272A',
    },
    detailText: {
        color: '#FFFFFF',
        lineHeight: 1.6,
    },
    videoWrapper: {
        position: 'relative',
        paddingBottom: '56.25%',
        height: 0,
        overflow: 'hidden',
        borderRadius: 8,
        marginTop: 15,
        marginBottom: 25,
        border: '1px solid #3F3F46',
    },
    iframe: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        border: 0,
    },
    repoLink: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        textDecoration: 'underline',
    },
};

const CATEGORIES = [
    'Web Application',
    'Game Development',
    'VR / Immersive Tech',
    'Video Editing',
];
const PROJECTS = [
    {
        id: 1,
        title: 'E-Commerce Web Store',
        category: 'Web Application',
        image: 'https://placehold.co',
        summary: 'A responsive full-stack web application for browsing and purchasing tech gadgets.',
        problem: 'Small local sellers need an easy, mobile-friendly storefront without high platform fees.',
        swot: [
            { competitor: 'Shopee', pros: 'Huge user base', cons: 'Cluttered interface and high seller fees' },
            { competitor: 'Carousell', pros: 'Easy listing', cons: 'No built-in shopping cart checkout' },
        ],
        features: ['Product Filtering', 'Shopping Cart', 'User Authentication'],
        skills: ['Full Stack Web Development', 'Database Design'],
        githubUrl: 'https://github.com',
    },
    {
        id: 2,
        title: 'Task Tracker Dashboard',
        category: 'Web Application',
        image: 'https://placehold.co',
        summary: 'A clean productivity web app for managing school project deadlines and milestones.',
        problem: 'Students juggle multiple module deliverables across separate spreadsheets and notes.',
        swot: [
            { competitor: 'Trello', pros: 'Visual Kanban boards', cons: 'Can feel cluttered for simple personal lists' },
            { competitor: 'Notion', pros: 'Highly customizable', cons: 'Requires heavy initial setup' },
        ],
        features: ['Drag-and-Drop Tasks', 'Deadline Reminders', 'Progress Bar'],
        skills: ['React', 'Front-End Development'],
        githubUrl: 'https://github.com',
    },
    {
        id: 3,
        title: '3D Dungeon Top-Down Shooter (GLP Project)',
        category: 'Game Development',
        image: game3D1,
        detailImage: game3D2,
        summary: 'A 3D top-down dungeon shooter built in Unity featuring 3 interactive player mechanics, a boss encounter, and iterative improvements driven by user playtesting.',
        problem: 'Early playtesting revealed dim dungeon visibility, missing wall collisions, player movement during cutscenes, and the lack of hold-to-shoot controls.',
        playtestResults: [
            '100% of testers reported enjoying the core gameplay loop and rated the overall difficulty as well-balanced (66.7% "Not too difficult", 33.3% "A bit").',
            '50% of testers noted the dungeon lighting was slightly dim—resolved by adjusting brazier and ambient lighting for clearer navigation.',
            'Fixed critical playtest bugs: added click-and-hold shooting, locked player movement during cutscenes, sealed gaps in dungeon wall geometry, and scaled up the boss enemy.',
        ],
        features: [
            '3 In-Game Player Interactions & Collectibles (Health Potions, Braziers, Interactive Props)',
            'Click-and-Hold Fireball Combat & Boss Fight Encounter',
            'Cutscene Camera & Movement Locking',
            'Iterative Lighting & Dungeon Wall Collision Fixes Based on User Feedback',
        ],
        skills: ['Unity 3D', 'C# Scripting', 'Level & Lighting Design', 'User Playtesting & Iteration'],
        videoUrl: 'https://youtube.com',
        githubUrl: 'https://forms.gle',
        linkLabel: 'View Playtest Feedback Form →',
    },
    {
        id: 4,
        title: '2D Fantasy Top-Down Zombie Shooter',
        category: 'Game Development',
        image: game2D1,
        detailImage: game2D2,
        summary: 'A 2D fantasy top-down zombie shooter built in Unity where players fight through hordes of zombies to locate and collect the treasure chest to win.',
        problem: 'Top-down survival shooters can feel aimless without a clear objective—combining wave combat with a chest-collection win condition creates tension between fighting and navigating.',
        swot: [
            { competitor: 'Vampire Survivors', pros: 'Addictive horde combat', cons: 'Purely timer-based survival without a physical goal to reach' },
            { competitor: 'Enter the Gungeon', pros: 'Tight top-down shooting', cons: 'High mechanical complexity for casual players' },
        ],
        features: [
            'Top-Down Movement & Aiming Combat System',
            'Zombie Enemy AI & Wave Spawning',
            'Treasure Chest Objective & Win-State Trigger',
            '2D Fantasy Tilemap Environment & Sprite Animations',
        ],
        skills: ['Unity 2D', 'C# Scripting', '2D Enemy AI', 'Tilemap & Level Design'],
        githubUrl: 'https://github.com',
    },
    {
        id: 5,
        title: 'VR PC Building Simulator',
        category: 'VR / Immersive Tech',
        image: vrGame1,
        detailImages: [vrGame2, vrGame3],
        summary: 'An interactive virtual reality PC building simulator where players teleport around a virtual workshop and assemble a computer part by part.',
        problem: 'Beginners often find physical PC building intimidating due to fragile, expensive hardware components—while smooth joystick movement in VR can trigger motion sickness.',
        swot: [
            { competitor: 'PC Building Simulator', pros: 'Detailed hardware catalog and realistic assembly', cons: 'Flat-screen desktop controls lack physical spatial immersion' },
            { competitor: 'Job Simulator VR', pros: 'Intuitive VR object grabbing and interactions', cons: 'Focused on comedic mini-games rather than structured hardware assembly' },
        ],
        features: [
            'Teleport Locomotion for Comfort-Friendly VR Room Navigation',
            'VR Hand-Grab & Snap-to-Slot PC Component Assembly (Motherboard, CPU, RAM, GPU, PSU)',
            'Step-by-Step Guided Build Progression',
            'Interactive 3D Workshop Environment Built in Unity XR',
        ],
        skills: ['Unity XR / VR Development', 'C# Scripting', '3D Interaction & Snap Mechanics', 'Teleport Locomotion'],
        githubUrl: 'https://github.com',
    },
    {
        id: 6,
        title: 'The ONE Item That Solves EVERYTHING In 7 Days To Die!',
        category: 'Video Editing',
        image: 'https://i.ytimg.com/vi/p-0W0RKmumc/hqdefault.jpg',
        summary: 'A high-retention gaming highlight edit crafted in DaVinci Resolve featuring expressive kinetic subtitles, layered sound effects, and comedic pacing.',
        audience: 'Survival gaming fans, 7 Days To Die players, and YouTube viewers looking for fast-paced, entertaining gameplay highlights.',
        concept: 'Structured around a strong hook and comedic timing—using dynamic zoom cuts, custom SFX, Fusion VFX accents, and animated kinetic subtitles to keep viewers engaged throughout the clip.',
        skills: ['DaVinci Resolve', 'Fusion VFX', 'Kinetic Subtitles', 'Audio Mixing & SFX'],
        videoUrl: 'https://youtube.com/embed/p-0W0RKmumc', 
        githubUrl: 'https://carrd.co',
        linkLabel: 'View More Edits on Carrd →',
    },
];
const Portfolio = ({ selectedProject, setSelectedProject }) => {
    const [hoveredBtn, setHoveredBtn] = useState(null);
    const [backHovered, setBackHovered] = useState(false);

    if (selectedProject) {
        const isVideo = selectedProject.category === 'Video Editing';

        return (
            <section style={styles.detailText}>
                <div style={styles.stickyBar}>
                    <button
                        onClick={() => setSelectedProject(null)}
                        onMouseEnter={() => setBackHovered(true)}
                        onMouseLeave={() => setBackHovered(false)}
                        style={{
                            ...styles.backBtn,
                            ...(backHovered ? styles.backBtnHovered : {}),
                        }}
                    >
                        ← Back to Portfolio
                    </button>
                </div>

                <FadeInSection>
                    <h2>{selectedProject.title}</h2>
                    <p>
                        <strong>Category:</strong> {selectedProject.category} | <strong>Skills:</strong> {selectedProject.skills.join(', ')}
                    </p>
                    {selectedProject.detailImage && (
                        <img
                            src={selectedProject.detailImage}
                            alt={`${selectedProject.title} Preview`}
                            style={styles.detailImage}
                        />
                    )}
                    {selectedProject.detailImages && (
                        <div style={styles.detailImageGrid}>
                            {selectedProject.detailImages.map((imgSrc, idx) => (
                                <img
                                    key={idx}
                                    src={imgSrc}
                                    alt={`${selectedProject.title} Screenshot ${idx + 2}`}
                                    style={styles.detailGridImage}
                                />
                            ))}
                        </div>
                    )}
                </FadeInSection>

                {isVideo ? (
                    <>
                        <FadeInSection>
                            <h3>1. Overview</h3>
                            <p>{selectedProject.summary}</p>
                        </FadeInSection>

                        <FadeInSection>
                            <h3>2. Target Audience</h3>
                            <p>{selectedProject.audience}</p>
                        </FadeInSection>

                        <FadeInSection>
                            <h3>3. Creative Concept & Execution</h3>
                            <p>{selectedProject.concept}</p>
                        </FadeInSection>
                    </>
                ) : (
                    <>
                        <FadeInSection>
                            <h3>1. Overview & Existing Problem</h3>
                            <p>{selectedProject.summary}</p>
                            <p><strong>Problem Statement:</strong> {selectedProject.problem}</p>
                        </FadeInSection>

                        <FadeInSection>
                            <h3>
                                {selectedProject.playtestResults
                                    ? '2. Playtesting & Iterative Improvements'
                                    : '2. Competitive Analysis (SWOT)'}
                            </h3>
                            {selectedProject.playtestResults ? (
                                <ul>
                                    {selectedProject.playtestResults.map((point, idx) => (
                                        <li key={idx} style={{ marginBottom: 8 }}>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <ul>
                                    {selectedProject.swot?.map((item, idx) => (
                                        <li key={idx} style={{ marginBottom: 8 }}>
                                            <strong>{item.competitor}:</strong> Pros — {item.pros} | Cons — {item.cons}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </FadeInSection>

                        <FadeInSection>
                            <h3>3. Key Features</h3>
                            <ul>
                                {selectedProject.features?.map((feat, idx) => (
                                    <li key={idx}>{feat}</li>
                                ))}
                            </ul>
                        </FadeInSection>
                    </>
                )}

                <FadeInSection>
                    {selectedProject.videoUrl && (
                        <>
                            <h3>{isVideo ? '4. Video Showcase' : '4. Demo Video'}</h3>
                            <div style={styles.videoWrapper}>
                                <iframe
                                    src={selectedProject.videoUrl}
                                    title={selectedProject.title}
                                    style={styles.iframe}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            </div>
                        </>
                    )}

                    {selectedProject.githubUrl && (
                        <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer" style={styles.repoLink}>
                            {selectedProject.linkLabel
                                ? selectedProject.linkLabel
                                : isVideo
                                ? 'Watch on YouTube →'
                                : 'View Source Code / Project Link →'}
                        </a>
                    )}
                </FadeInSection>
            </section>
        );
    }

    return (
        <section>
            {CATEGORIES.map((category) => {
                const categoryProjects = PROJECTS.filter((p) => p.category === category);
                if (categoryProjects.length === 0) return null;

                return (
                    <div key={category} style={styles.categorySection}>
                        <FadeInSection>
                            <h2 style={styles.categoryTitle}>{category}</h2>
                        </FadeInSection>

                        <div style={styles.grid}>
                            {categoryProjects.map((project) => (
                                <FadeInSection key={project.id}>
                                    <div style={styles.card}>
                                        {project.image && (
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                style={styles.cardImage}
                                            />
                                        )}
                                        <p style={styles.summary}>{project.summary}</p>
                                        <button
                                            onClick={() => setSelectedProject(project)}
                                            onMouseEnter={() => setHoveredBtn(project.id)}
                                            onMouseLeave={() => setHoveredBtn(null)}
                                            style={{
                                                ...styles.caseBtn,
                                                ...(hoveredBtn === project.id ? styles.caseBtnHovered : {}),
                                            }}
                                        >
                                            View Work
                                        </button>
                                    </div>
                                </FadeInSection>
                            ))}
                        </div>
                    </div>
                );
            })}
        </section>
    );
};

export default Portfolio;

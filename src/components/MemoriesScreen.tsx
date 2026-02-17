import React, { useState, useRef } from 'react';
import './MemoriesScreen.css';

type MemoriesScreenProps = {
    onNext: () => void;
};

// src/components/MemoriesScreen.tsx

type Memory = {
    id: number;
    image: string;
    title: string;
    caption: string;
};

// TODO: replace these image paths with your real photos
const memories: Memory[] = [
    {
        id: 1,
        image: '/images/memory1.jpeg',
        title: 'Remember this???',
        caption: 'Our very first picture together!!',
    },
    {
        id: 2,
        image: '/images/memory2.jpeg',
        title: 'A smile so simple yet...',
        caption: 'The kind of smile that makes everything else not matter.',
    },
    {
        id: 3,
        image: '/images/memory3.jpeg',
        title: 'What a dancer you are🔥🔥',
        caption: 'Proof that you were a godess in your previous life.',
    },
    {
        id: 4,
        image: '/images/memory4.jpeg',
        title: 'BIG day, BIG memory',
        caption: 'We didn’t plan anything special, but it still became a favourite.',
    },
    {
        id: 5,
        image: '/images/memory5.jpeg',
        title: 'Party kodsilla anbeda amele',
        caption: 'Documented evidence that I have thrown a party(even though it is your birthday',
    },
    {
        id: 6,
        image: '/images/memory6.jpeg',
        title: 'HOTTIE😏!!!',
        caption: 'MY SCREEN IS ON FIREEEEE🔥🔥.',
    },
];


const MemoriesScreen: React.FC<MemoriesScreenProps> = ({ onNext }) => {
    const [hasStarted, setHasStarted] = useState(false); // user clicked play at least once
    const [isPlaying, setIsPlaying] = useState(false);
    const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
    const iframeRef = useRef<HTMLIFrameElement | null>(null);

    const handleFirstPlay = () => {
        setHasStarted(true);
        setIsPlaying(true);
        // The user will see the small Spotify player inside the card and can press its play if needed.
    };

    const handleToggleIntent = () => {
        setIsPlaying((prev) => !prev);
        // We can’t reliably control the iframe audio from here due to cross-origin,
        // but this button represents the user’s intent (Play/Pause).
    };

    return (
        <div className="memories-screen">
            <div className="memories-screen__content">
                <h1 className="memories-screen__heading">
                    Some of my favorite versions of you.
                </h1>
                <p className="memories-screen__subtitle">
                    First, hit play. Then look at us properly.
                </p>

                <div className="memories-screen__main">
                    {/* Photos */}
                    <div
                        className={
                            hasStarted
                                ? 'memories-screen__photos'
                                : 'memories-screen__photos memories-screen__photos--blurred'
                        }
                    >
                        <div className="memories-screen__grid">
                            {memories.map((memory) => (
                                <div
                                    key={memory.id}
                                    className="memory-card"
                                    onClick={() => hasStarted && setSelectedMemory(memory)}
                                    style={{ cursor: hasStarted ? 'pointer' : 'default' }}
                                >
                                    <img
                                        src={memory.image}
                                        alt={memory.title}
                                        className="memory-card__image"
                                    />
                                    <div className="memory-card__title">{memory.title}</div>
                                    <div className="memory-card__caption">{memory.caption}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Radio / player side */}
                    <div className="memories-screen__player">
                        <div className={hasStarted ? 'memories-screen__player-card memories-screen__player-card--compact' : 'memories-screen__player-card'}>
                            {!hasStarted && (
                                <>
                                    <div className="memories-screen__player-dial" />
                                    <p className="memories-screen__player-text">
                                        Press play to start our song and unblur everything.
                                    </p>
                                    <button
                                        type="button"
                                        className="memories-screen__player-button"
                                        onClick={handleFirstPlay}
                                    >
                                        ▶ PLAY
                                    </button>
                                </>
                            )}

                            {hasStarted && (
                                <>
                                    <div className="memories-screen__player-indicator" />
                                    <div className="memories-screen__player-now">
                                        <span className="memories-screen__player-label">Now playing</span>
                                        <span className="memories-screen__player-title">
                                            the song I think of when I think of you
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        className="memories-screen__player-button"
                                        onClick={handleToggleIntent}
                                    >
                                        {isPlaying ? '⏸ PAUSE' : '▶ PLAY'}
                                    </button>
                                </>
                            )}

                            {/* Tiny Spotify embed, always mounted, visually subtle */}
                            <div className="memories-screen__spotify-embed">
                                <iframe
                                    ref={iframeRef}
                                    title="Our Spotify song"
                                    data-testid="embed-iframe"
                                    style={{ borderRadius: '12px' }}
                                    src="https://open.spotify.com/embed/track/3xj5rFSQhaY78LNVWS5cGQ?utm_source=generator&theme=0"
                                    width="100%"
                                    height="80"
                                    frameBorder={0}
                                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="memories-screen__actions">
                    <button
                        type="button"
                        className="memories-screen__continue-button"
                        onClick={onNext}
                    >
                        More reasons you’re a legend
                    </button>
                </div>
            </div>

            {/* Lightbox Overlay */}
            {selectedMemory && (
                <div
                    className="memories-screen__lightbox"
                    onClick={() => setSelectedMemory(null)}
                >
                    <div
                        className="memories-screen__lightbox-inner"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="memories-screen__lightbox-image-container">
                            <img
                                src={selectedMemory.image}
                                alt={selectedMemory.title}
                                className="memories-screen__lightbox-image"
                            />
                        </div>
                        <div className="memories-screen__lightbox-caption">
                            <h3>{selectedMemory.title}</h3>
                            <p>{selectedMemory.caption}</p>
                        </div>
                        <button
                            type="button"
                            className="memories-screen__lightbox-close"
                            onClick={() => setSelectedMemory(null)}
                        >
                            ✕ Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MemoriesScreen;

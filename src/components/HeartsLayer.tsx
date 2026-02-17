import React from 'react';
import './HeartsLayer.css';

const HeartsLayer: React.FC = () => {
    return (
        <div className="hearts-layer">
            {Array.from({ length: 12 }).map((_, index) => (
                <span
                    key={index}
                    className={`heart heart--${(index % 12) + 1}`}
                >
                    ♥
                </span>
            ))}
        </div>
    );
};

export default HeartsLayer;

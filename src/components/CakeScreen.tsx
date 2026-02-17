import { useState, type CSSProperties } from 'react';
import './CakeScreen.css';

type CakeScreenProps = {
    onComplete: () => void;
};

const CakeScreen = ({ onComplete }: CakeScreenProps) => {
    const totalCandles = 22;
    const [clickCount, setClickCount] = useState(0);

    // Calculate remaining candles
    const candlesLeft = Math.max(0, totalCandles - clickCount);

    // Handle click on the cake area
    const handleCakeClick = () => {
        if (clickCount < totalCandles) {
            const newCount = clickCount + 1;
            setClickCount(newCount);

            // Check for completion immediately after increment
            if (newCount === totalCandles) {
                // Delay callback slightly so user sees the last candle go out
                setTimeout(() => {
                    onComplete();
                    // TODO: trigger confetti animation here before moving to the next screen
                }, 800);
            }
        }
    };

    // Helper to position candles in a circle
    const getCandlePositionStyle = (index: number, total: number): CSSProperties => {
        // Distribute candles evenly around the circle
        const angle = (index / total) * 2 * Math.PI; // 0 to 2π
        // Radius percentage (from center). 
        // 38% gives good padding from edge (50% is edge).
        const radius = 38;

        // Center is 50%, 50%
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);

        return {
            position: 'absolute',
            left: `${x}%`,
            top: `${y}%`,
            transform: 'translate(-50%, -50%)', // Center the candle element itself on the point
        };
    };

    return (
        <div className="cake-screen">
            <div className="cake-screen__content">
                <p className="cake-screen__text">
                    I always wanted my wish to be the last one on your birthday.
                </p>
                <p className="cake-screen__instruction">
                    Start by making your wish first. Blow out all 22 candles by tapping the cake.
                </p>

                <div
                    className="cake-screen__cake-area"
                    onClick={handleCakeClick}
                    role="button"
                    aria-label="Birthday cake with 22 candles. Tap to blow them out."
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            handleCakeClick();
                        }
                    }}
                >
                    <div className="cake-screen__cake-top">
                        <div className="cake-screen__cake-text">
                            HAPPY BIRTHDAY
                            <br />
                            BHARGAVI
                        </div>
                        {Array.from({ length: totalCandles }).map((_, index) => {
                            // Determine lighting based on index vs candlesLeft
                            // Indices 0 to candlesLeft-1 are lit.
                            const isLit = index < candlesLeft;

                            return (
                                <div
                                    key={index}
                                    className={`cake-screen__candle ${isLit ? 'cake-screen__candle--lit' : 'cake-screen__candle--unlit'}`}
                                    style={getCandlePositionStyle(index, totalCandles)}
                                >
                                    {isLit && <span className="cake-screen__flame">🔥</span>}
                                    <div className="cake-screen__candle-body" />
                                </div>
                            );
                        })}
                    </div>
                </div>

                <p className="cake-screen__counter">
                    Candles left: {candlesLeft}
                </p>
            </div>
        </div>
    );
};

export default CakeScreen;

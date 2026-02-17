import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import './BirthdayRevealScreen.css';

type BirthdayRevealScreenProps = {
    onNext: () => void;
};

const BirthdayRevealScreen: React.FC<BirthdayRevealScreenProps> = ({ onNext }) => {
    useEffect(() => {
        const duration = 45 * 1000;
        const animationEnd = Date.now() + duration;
        let animationFrameId: number;

        const runConfetti = () => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return;
            }

            // Confetti from left and right
            confetti({
                particleCount: 2,
                angle: 60,
                spread: 95,
                origin: { x: 0 },
                colors: ['#ff6b9d', '#ff477e', '#ffe4f3']
            });
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 95,
                origin: { x: 1 },
                colors: ['#ff6b9d', '#ff477e', '#ffe4f3']
            });

            animationFrameId = requestAnimationFrame(runConfetti);
        };

        runConfetti();

        return () => {
            cancelAnimationFrame(animationFrameId);
            confetti.reset();
        };
    }, []);

    return (
        <div className="birthday-reveal">
            {/* Floating balloons background */}
            <div className="birthday-reveal__balloons">
                {Array.from({ length: 94 }).map((_, index) => (
                    <div
                        key={index}
                        className={`balloon balloon--${(index % 98) + 1}`}
                    />
                ))}
            </div>

            <div className="birthday-reveal__content">
                <h1 className="birthday-reveal__heading">
                    MANY MORE HAPPY RETURNS OF THE DAY BHARGAVI!!!
                </h1>
                <p className="birthday-reveal__subheading">
                    Now that your wish is done, answer these questions girlll.
                </p>
                <button className="birthday-reveal__button" onClick={onNext}>
                    CONTINUE
                </button>
            </div>
        </div>
    );
};

export default BirthdayRevealScreen;

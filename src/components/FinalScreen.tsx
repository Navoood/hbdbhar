import React from 'react';
import './FinalScreen.css';

type FinalScreenProps = {
    onRestart: () => void;
};

const reasons = [
    'You’re fun-loving and still somehow more mature than all of us.',
    'You’re loyal in a way that makes people feel safe.',
    'You turn random moments into 90s playlists and mini concerts.',
    'You can sing, dance, and act like you’re auditioning for a movie, even when it’s just us.',
    'You listen, you understand, and you stay. That’s rare.',
    'You make ordinary days feel like stories I’ll tell for years.',
];

const FinalScreen: React.FC<FinalScreenProps> = ({ onRestart }) => {
    return (
        <div className="final-screen">
            <div className="final-screen__content">
                <h1 className="final-screen__reasons-heading">
                    Reasons you’re impossible to forget.
                </h1>

                <div className="final-screen__reasons-grid">
                    {reasons.map((reason, index) => (
                        <div key={index} className="reason-card">
                            <div className="reason-card__title">Reason #{index + 1}</div>
                            <div className="reason-card__text">{reason}</div>
                        </div>
                    ))}
                </div>

                <div className="final-screen__message">
                    <h2 className="final-screen__message-heading">
                        My last wish for your 22nd.
                    </h2>
                    <p className="final-screen__message-text">
                        Bhargavi,
                        <br /><br />
                        We didn’t start off as those friends who know each other from day one, and maybe that’s exactly why this feels so special. We just randomly met, things clicked in a way I still can’t fully explain, and from that day it’s never really felt like we were strangers at all.
                        <br /><br />
                        Somewhere between the small conversations, the random roasts, the serious talks, and all the stupid little moments, you became that person who doesn’t feel temporary. It doesn’t feel forced, it doesn’t feel complicated – it just feels like you’ve always been there, even if the calendar says you came in later.
                        <br /><br />
                        You’ve seen my different versions, the annoying ones, the quiet ones, the confused ones – and somehow you still stay. You listen, you understand in your own way, and you stand there like it’s natural. That kind of comfort is rare, and I don’t take it lightly.
                        <br /><br />
                        So here’s the part I really want you to remember, not just today but on every random Tuesday when life feels heavy: I’m not here only for the fun, easy, aesthetic moments. I’m here for the overthinking, for the late replies, for the days you don’t feel like yourself, for the times you don’t even know what you need. I’m here when it’s loud, and I’m here when it’s just quiet.
                        <br /><br />
                        I don’t know how life is going to change, who will come, who will go, or where both of us will end up. But I do know this – the day we randomly met and everything just clicked is something I’m always going to be grateful for. And as long as you’ll let me, I’ll be there. As a constant. Not perfect, not always saying the right things, but there.
                        <br /><br />
                        Happy 22nd birthday, Bhargavi.
                        <br />
                        I hope you never forget how deeply you’re cared for, how important you are, and how lucky I feel that our paths crossed exactly when they did. The bracelet you have gifted me is a part of my personality now. Finally I want to say: ರಾಯರಿದ್ದಾರೆ
                        <br /><br />
                        From,
                        <br />
                        The idiot who plans on being there for a very, very long time.NAVOD
                    </p>
                </div>

                <div className="final-screen__actions">
                    <button
                        type="button"
                        className="final-screen__button"
                        onClick={onRestart}
                    >
                        Start from the candles again
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FinalScreen;

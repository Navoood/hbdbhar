import React, { useState } from 'react';
import './QuestionsScreen.css';

type QuestionsScreenProps = {
    onNext: () => void;
};

type Question = {
    id: number;
    text: string;
    options: string[];
    feedback: string;
};

const questions: Question[] = [
    {
        id: 0,
        text: "What do I call you the most?",
        options: ["Broo", "Naayi", "Guruuuu"],
        feedback: "Whichever you picked... you know I say it with full love and full irritation.",
    },
    {
        id: 1,
        text: "If someone sees us together, what do they probably think?",
        options: ["These two never shut up", "These two are always roasting each other", "These two secretly like each other’s company too much"],
        feedback: "All three are correct and you know it.",
    },
    {
        id: 2,
        text: "What is your superpower?",
        options: ["Be good at everything", "Wearing white Crocs", "Being there for people even when you’re tired"],
        feedback: "You’re annoyingly good at all three, especially the last one.",
    },
    {
        id: 4,
        text: "If your life was a movie scene, what would you be doing?",
        options: ["Arguing with me for no reason", "Smiling like a baby with so much of innocence", "Silently caring about everyone like it’s your full-time job"],
        feedback: "Honestly? You’d probably somehow do all three in the same scene.",
    },
    {
        id: 5,
        text: "What do you think I’ll still be doing 10 years from now?",
        options: ["Still calling you NAAYI", "Still sending you songs randomly", "Still being there on your birthday"],
        feedback: "Spoiler: the correct answer is ‘all of the above’.",
    },
    {
        id: 6,
        text: "How many times have you saved my mood with your singing?",
        options: ["Once or twice", "Too many times to count", "Every single time"],
        feedback: "Correct. You have no idea how much your songs help."
    },
    {
        id: 7,
        text: "When you dance, it looks like…",
        options: ["A movie scene", "A reel that deserves a million likes", "My favorite view"],
        feedback: "I’ll always choose the last option."
    },
];

const QuestionsScreen: React.FC<QuestionsScreenProps> = ({ onNext }) => {
    // Initialize state dynamically based on questions array
    const [answers, setAnswers] = useState<Record<number, string | null>>(() => {
        const initial: Record<number, string | null> = {};
        questions.forEach(q => initial[q.id] = null);
        return initial;
    });

    const allAnswered = questions.every(q => answers[q.id] !== null);

    const handleSelect = (questionId: number, option: string) => {
        setAnswers((prev) => ({
            ...prev,
            [questionId]: option,
        }));
    };

    return (
        <div className="questions-screen">
            <div className="questions-screen__content">
                <h2 className="questions-screen__heading">Quick quiz time, madam.</h2>
                <p className="questions-screen__subheading">
                    There are no wrong answers, but there are definitely answers I’ll laugh at.
                </p>

                <div className="questions-screen__list">
                    {questions.map((q) => {
                        const selectedOption = answers[q.id];
                        const isAnswered = selectedOption !== null;

                        return (
                            <div key={q.id} className="question-card">
                                <p className="question-text">{q.text}</p>
                                <div className="question-options">
                                    {q.options.map((option) => (
                                        <button
                                            key={option}
                                            className={`question-option ${selectedOption === option ? 'question-option--selected' : ''
                                                }`}
                                            onClick={() => handleSelect(q.id, option)}
                                            disabled={isAnswered && selectedOption !== option} // Disable unselected options after answering
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                                {isAnswered && (
                                    <div className="question-feedback">
                                        {q.feedback}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="questions-screen__actions">
                    <button
                        className="questions-screen__button"
                        disabled={!allAnswered}
                        onClick={onNext}
                    >
                        CONTINUE
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuestionsScreen;

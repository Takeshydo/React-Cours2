import React from 'react';

export default function SingleCard({ card, handleChoice, flipped, disabled }) {
    const handleClick = () => {
        if (!disabled) {
            handleChoice(card);
        }
    };

    return (
        <div className="card">
            <div className={flipped ? "flipped" : ""}>
                <div className="front">
                    <span className="letter">{card.letter}</span>
                </div>
                <div className="back" onClick={handleClick}>
                    <span className="cover">?</span>
                </div>
            </div>
        </div>
    );
}
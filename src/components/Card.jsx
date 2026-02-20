export default function Card({ card, handleChoice, flipped, disabled }) {
    const handleClick = () => {
        if (!disabled) {
            handleChoice(card);
        }
    };

    return (
        <div className={`card ${flipped ? 'flipped' : ''}`}>
            <div className="card-inner" onClick={handleClick}>
                {/* Le devant de la carte (l'image) */}
                <div className="card-front">
                    <img src={card.src} alt="card front" />
                </div>
                {/* Le dos de la carte (le logo sunnyside par exemple) */}
                <div className="card-back">
                    <span>?</span>
                </div>
            </div>
        </div>
    );
};
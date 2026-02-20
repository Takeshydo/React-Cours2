import { useState, useEffect, useCallback } from 'react';
import SingleCard from './components/SingleCard';
import './App.css';

const cardLetters = [
    { letter: "A", matched: false },
    { letter: "B", matched: false },
    { letter: "C", matched: false },
    { letter: "D", matched: false },
    { letter: "E", matched: false },
    { letter: "F", matched: false },
];

function App() {
    const [cards, setCards] = useState([]);
    const [turns, setTurns] = useState(0);
    const [choiceOne, setChoiceOne] = useState(null);
    const [choiceTwo, setChoiceTwo] = useState(null);
    const [disabled, setDisabled] = useState(false);

    const shuffleCards = useCallback(() => {
        const shuffledCards = [...cardLetters, ...cardLetters]
            .sort(() => Math.random() - 0.5)
            .map((card) => ({ ...card, id: Math.random() }));

        setChoiceOne(null);
        setChoiceTwo(null);
        setCards(shuffledCards);
        setTurns(0);
    }, []);

    const resetTurn = useCallback(() => {
        setChoiceOne(null);
        setChoiceTwo(null);
        setDisabled(false);
        setTurns(prevTurns => prevTurns + 1);
    }, []);

    const handleChoice = (card) => {
        choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
    };

    useEffect(() => {
        if (choiceOne && choiceTwo) {
            setDisabled(true);
            if (choiceOne.letter === choiceTwo.letter) {
                setCards(prevCards => {
                    return prevCards.map(card => {
                        if (card.letter === choiceOne.letter) {
                            return { ...card, matched: true };
                        }
                        return card;
                    });
                });
                resetTurn();
            } else {
                setTimeout(() => resetTurn(), 1000);
            }
        }
    }, [choiceOne, choiceTwo, resetTurn]);

    useEffect(() => {
        shuffleCards();
    }, [shuffleCards]);

    return (
        <div className="App">
            <h1>Memory Alphabet</h1>
            <button onClick={shuffleCards}>Nouvelle Partie</button>
            <p>Coups : {turns}</p>

            <div className="card-grid">
                {cards.map(card => (
                    <SingleCard
                        key={card.id}
                        card={card}
                        handleChoice={handleChoice}
                        flipped={card === choiceOne || card === choiceTwo || card.matched}
                        disabled={disabled}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;
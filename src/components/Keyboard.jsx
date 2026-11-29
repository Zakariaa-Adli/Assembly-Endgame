const alphabet = "abcdefghijklmnopqrstuvwxyz"

export default function Keyboard({ guessedLetters, onLetterClick }) {
    const keyboardElements = alphabet.split("").map(letter => (
        <button
            key={letter}
            onClick={() => onLetterClick(letter)}
            disabled={guessedLetters.includes(letter)}
        >
            {letter.toUpperCase()}
        </button>
    ))

    return (
        <section className="keyboard">
            {keyboardElements}
        </section>
    )
}
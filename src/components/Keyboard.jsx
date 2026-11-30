import { clsx } from "clsx"

const alphabet = "abcdefghijklmnopqrstuvwxyz"

export default function Keyboard({ guessedLetters, onLetterClick, currentWord, isGameOver }) {
    const keyboardElements = alphabet.split("").map(letter => {
        const isGuessed = guessedLetters.includes(letter)
        const isCorrect = currentWord.includes(letter)

        return (
            <button
                key={letter}
                onClick={() => onLetterClick(letter)}
                disabled={isGuessed || isGameOver}
                className={clsx({
                    correct: isGuessed && isCorrect,
                    wrong: isGuessed && !isCorrect,
                })}
            >
                {letter.toUpperCase()}
            </button>
        )
    })

    return (
        <section className="keyboard">
            {keyboardElements}
        </section>
    )
}
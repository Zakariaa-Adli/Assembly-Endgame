import { clsx } from "clsx"

const alphabet = "abcdefghijklmnopqrstuvwxyz"

export default function Keyboard({
    guessedLetters,
    onLetterClick,
    currentWord,
    isGameOver,
}) {
    const keyboardElements = alphabet.split("").map(letter => {
        const isGuessed = guessedLetters.includes(letter)
        const isCorrect = currentWord.includes(letter)

        let label = `Letter ${letter.toUpperCase()}, not guessed`
        if (isGuessed && isCorrect) label = `Letter ${letter.toUpperCase()}, correct`
        if (isGuessed && !isCorrect) label = `Letter ${letter.toUpperCase()}, wrong`

        return (
            <button
                type="button"
                key={letter}
                onClick={() => onLetterClick(letter)}
                disabled={isGuessed || isGameOver}
                className={clsx({
                    correct: isGuessed && isCorrect,
                    wrong: isGuessed && !isCorrect,
                })}
                aria-label={label}
            >
                {letter.toUpperCase()}
            </button>
        )
    })

    return (
        <section className="keyboard" aria-label="On-screen keyboard">
            {keyboardElements}
        </section>
    )
}
import { clsx } from "clsx"

export default function WordDisplay({ currentWord, guessedLetters, isGameLost }) {
    const letterElements = currentWord.split("").map((letter, index) => {
        const isGuessed = guessedLetters.includes(letter)
        const showLetter = isGuessed || isGameLost

        return (
            <span
                className={clsx("letter", isGuessed && "correct", isGameLost && !isGuessed && "incorrect")}
                key={index}
            >
                {showLetter ? letter.toUpperCase() : ""}
            </span>
        )
    })

    return (
        <section className="word">
            {letterElements}
        </section>
    )
}
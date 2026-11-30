import { clsx } from "clsx"

export default function WordDisplay({ currentWord, guessedLetters, isGameLost }) {
    const letterElements = currentWord.split("").map((letter, index) => {
        const isGuessed = guessedLetters.includes(letter)
        const showLetter = isGuessed || isGameLost

        return (
            <span
                className={clsx(
                    "letter",
                    isGuessed && "correct",
                    isGameLost && !isGuessed && "incorrect"
                )}
                key={index}
                aria-hidden="true"
            >
                {showLetter ? letter.toUpperCase() : ""}
            </span>
        )
    })

    const readableWord = currentWord
        .split("")
        .map(letter =>
            guessedLetters.includes(letter) || isGameLost
                ? letter.toUpperCase()
                : "blank"
        )
        .join(", ")

    return (
        <section className="word" role="img" aria-label={`Word: ${readableWord}`}>
            {letterElements}
        </section>
    )
}
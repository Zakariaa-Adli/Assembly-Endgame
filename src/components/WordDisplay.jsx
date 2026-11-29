export default function WordDisplay({ currentWord, guessedLetters }) {
    const letterElements = currentWord.split("").map((letter, index) => {
        const isGuessed = guessedLetters.includes(letter)

        return (
            <span className="letter" key={index}>
                {isGuessed ? letter.toUpperCase() : ""}
            </span>
        )
    })

    return (
        <section className="word">
            {letterElements}
        </section>
    )
}
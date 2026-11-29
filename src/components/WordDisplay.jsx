// WordDisplay component: shows the current word as letter boxes.
// It receives data from App.jsx through props:
// - currentWord: the word the player needs to guess
// - guessedLetters: array of letters the player has already guessed
export default function WordDisplay({ currentWord, guessedLetters }) {
    // Split the word into individual letters, then map each letter to a <span>.
    const letterElements = currentWord.split("").map((letter, index) => {
        // Check if this letter has been guessed by the player.
        const isGuessed = guessedLetters.includes(letter)

        return (
            // Each letter gets its own box/span.
            // key uses index here because letters can repeat in other words;
            // for this simple case index is acceptable.
            <span className="letter" key={index}>
                {/* If guessed, show the letter in uppercase; otherwise show nothing */}
                {isGuessed ? letter.toUpperCase() : ""}
            </span>
        )
    })

    return (
        // Section that wraps all letter boxes
        <section className="word">
            {/* Render the letter boxes */}
            {letterElements}
        </section>
    )
}
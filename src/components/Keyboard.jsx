// All alphabet letters used to build the on-screen keyboard.
const alphabet = "abcdefghijklmnopqrstuvwxyz"

// Keyboard component: renders clickable letter buttons.
// Props from App.jsx:
// - guessedLetters: used to disable already guessed letters
// - onLetterClick: function to call when a letter button is clicked
export default function Keyboard({ guessedLetters, onLetterClick }) {
    // Convert the alphabet string into an array of letters, then map to buttons.
    const keyboardElements = alphabet.split("").map(letter => (
        <button
            key={letter} // Unique key for each button (the letter itself is unique)
            onClick={() => onLetterClick(letter)} // Call parent function with the clicked letter
            disabled={guessedLetters.includes(letter)} // Disable button if letter was already guessed
        >
            {/* Show the letter in uppercase on the button */}
            {letter.toUpperCase()}
        </button>
    ))

    return (
        // Section that wraps all keyboard buttons
        <section className="keyboard">
            {/* Render the keyboard buttons */}
            {keyboardElements}
        </section>
    )
}
// Import useState hook from React to manage component state.
import { useState } from "react"

// Import all child components used inside the App.
import Header from "./components/Header"
import GameStatus from "./components/GameStatus"
import LanguageChips from "./components/LanguageChips"
import WordDisplay from "./components/WordDisplay"
import Keyboard from "./components/Keyboard"
import NewGameButton from "./components/NewGameButton"

// App is the main/parent component of the application.
// It holds the shared state and passes data/functions down to children via props.
export default function App() {
    // State: the word the player must guess.
    // For now it's fixed to "react"; later it can be chosen randomly.
    const [currentWord, setCurrentWord] = useState("react")

    // State: array of letters the player has guessed so far.
    // Starts as an empty array because no guesses have been made yet.
    const [guessedLetters, setGuessedLetters] = useState([])

    // Adds a guessed letter to state, but only if it hasn't been guessed before.
    function addGuessedLetter(letter) {
        // Use the functional update form to safely compute from previous state.
        setGuessedLetters(prevLetters =>
            // If the letter is already in the array, keep the array unchanged.
            prevLetters.includes(letter)
                ? prevLetters
                // Otherwise, create a new array with the old letters + the new letter.
                : [...prevLetters, letter]
        )
    }

    // Resets the game to its initial state for a new round.
    function startNewGame() {
        // Clear all guessed letters.
        setGuessedLetters([])
        // Reset the current word (useful now, and ready for future random-word logic).
        setCurrentWord("react")
    }

    return (
        // <main> wraps the whole game UI.
        <main>
            {/* Game title and description */}
            <Header />

            {/* Current game status message */}
            <GameStatus />

            {/* List of programming language chips */}
            <LanguageChips />

            {/* Word display: receives the word and guessed letters as props */}
            <WordDisplay
                currentWord={currentWord}
                guessedLetters={guessedLetters}
            />

            {/* On-screen keyboard: receives guessed letters and click handler */}
            <Keyboard
                guessedLetters={guessedLetters}
                onLetterClick={addGuessedLetter}
            />

            {/* Button to start a new game: receives the reset handler */}
            <NewGameButton onNewGame={startNewGame} />
        </main>
    )
}
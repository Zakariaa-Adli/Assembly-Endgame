import { useState } from "react"

import Header from "./components/Header"
import GameStatus from "./components/GameStatus"
import LanguageChips from "./components/LanguageChips"
import WordDisplay from "./components/WordDisplay"
import Keyboard from "./components/Keyboard"
import NewGameButton from "./components/NewGameButton"

export default function App() {
    const [currentWord, setCurrentWord] = useState("react")
    const [guessedLetters, setGuessedLetters] = useState([])
    
    const wrongGuessCount = guessedLetters
      .filter(letter => !currentWord.includes(letter))
      .length

    function addGuessedLetter(letter) {
        setGuessedLetters(prevLetters =>
            prevLetters.includes(letter)
                ? prevLetters
                : [...prevLetters, letter]
        )
    }

    function startNewGame() {
        setGuessedLetters([])
        setCurrentWord("react")
    }

    return (
        <main>
            <Header />
            <GameStatus wrongGuessCount={wrongGuessCount} />
            <LanguageChips wrongGuessCount={wrongGuessCount} />

            <WordDisplay
                currentWord={currentWord}
                guessedLetters={guessedLetters}
            />

            <Keyboard
                guessedLetters={guessedLetters}
                onLetterClick={addGuessedLetter}
                currentWord={currentWord}
            />

            <NewGameButton onNewGame={startNewGame} />
        </main>
    )
}
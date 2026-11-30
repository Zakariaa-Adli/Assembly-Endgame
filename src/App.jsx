import { useEffect, useState } from "react"

import Header from "./components/Header"
import GameStatus from "./components/GameStatus"
import LanguageChips from "./components/LanguageChips"
import WordDisplay from "./components/WordDisplay"
import Keyboard from "./components/Keyboard"
import NewGameButton from "./components/NewGameButton"
import { languages } from "./data/languages"
import { getRandomWord } from "./data/words"


const maxWrongGuesses = languages.length

export default function App() {
    const [currentWord, setCurrentWord] = useState(getRandomWord)
    const [guessedLetters, setGuessedLetters] = useState([])

    const wrongGuessCount = guessedLetters.filter(
        letter => !currentWord.includes(letter)
    ).length

    const isGameWon = currentWord
        .split("")
        .every(letter => guessedLetters.includes(letter))

    const isGameLost = wrongGuessCount >= maxWrongGuesses
    const isGameOver = isGameWon || isGameLost

    function addGuessedLetter(letter) {
        setGuessedLetters(prevLetters =>
            prevLetters.includes(letter)
                ? prevLetters
                : [...prevLetters, letter]
        )
    }

    function startNewGame() {
        setCurrentWord(getRandomWord())
        setGuessedLetters([])
    }

    useEffect(() => {
        function handleKeyDown(event) {
            const letter = event.key.toLowerCase()

            if (!/^[a-z]$/.test(letter)) return
            if (isGameOver) return

            addGuessedLetter(letter)
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [isGameOver, currentWord])

    return (
        <main>
            <Header />

            <GameStatus
                currentWord={currentWord}
                guessedLetters={guessedLetters}
                wrongGuessCount={wrongGuessCount}
                isGameWon={isGameWon}
                isGameLost={isGameLost}
                isGameOver={isGameOver}
            />

            <LanguageChips
                wrongGuessCount={wrongGuessCount}
                isGameOver={isGameOver}
            />

            <WordDisplay
                currentWord={currentWord}
                guessedLetters={guessedLetters}
                isGameLost={isGameLost}
            />

            <Keyboard
                guessedLetters={guessedLetters}
                onLetterClick={addGuessedLetter}
                currentWord={currentWord}
                isGameOver={isGameOver}
            />

            {isGameOver && <NewGameButton onNewGame={startNewGame} />}
        </main>
    )
}
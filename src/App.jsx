import { useEffect, useRef, useState } from "react"

import Header from "./components/Header"
import GameStatus from "./components/GameStatus"
import LanguageChips from "./components/LanguageChips"
import WordDisplay from "./components/WordDisplay"
import Keyboard from "./components/Keyboard"
import NewGameButton from "./components/NewGameButton"
import Stats from "./components/Stats"
import { languages } from "./data/languages"
import { getRandomWord } from "./data/words"

const maxWrongGuesses = languages.length
const statsStorageKey = "assembly-endgame-stats"

const initialStats = {
    wins: 0,
    losses: 0,
    currentStreak: 0,
    bestStreak: 0,
}

function loadStats() {
    try {
        const stored = localStorage.getItem(statsStorageKey)
        if (!stored) return initialStats
        return { ...initialStats, ...JSON.parse(stored) }
    } catch {
        return initialStats
    }
}

export default function App() {
    const [currentWord, setCurrentWord] = useState(getRandomWord)
    const [guessedLetters, setGuessedLetters] = useState([])
    const [stats, setStats] = useState(loadStats)

    const hasRecordedResult = useRef(false)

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

    useEffect(() => {
        if (!isGameOver) {
            hasRecordedResult.current = false
            return
        }

        if (hasRecordedResult.current) return
        hasRecordedResult.current = true

        setStats(prevStats => {
            if (isGameWon) {
                const currentStreak = prevStats.currentStreak + 1
                return {
                    ...prevStats,
                    wins: prevStats.wins + 1,
                    currentStreak,
                    bestStreak: Math.max(prevStats.bestStreak, currentStreak),
                }
            }

            return {
                ...prevStats,
                losses: prevStats.losses + 1,
                currentStreak: 0,
            }
        })
    }, [isGameOver, isGameWon])

    useEffect(() => {
        localStorage.setItem(statsStorageKey, JSON.stringify(stats))
    }, [stats])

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

            <Stats
                wins={stats.wins}
                losses={stats.losses}
                currentStreak={stats.currentStreak}
                bestStreak={stats.bestStreak}
            />
        </main>
    )
}
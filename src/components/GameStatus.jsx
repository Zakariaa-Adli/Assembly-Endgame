import { clsx } from "clsx"
import Confetti from "react-confetti"

export default function GameStatus({
    currentWord,
    wrongGuessCount,
    isGameWon,
    isGameLost,
}) {
    if (isGameWon) {
        return (
            <>
                <Confetti
                    recycle={false}
                    numberOfPieces={1000}
                    aria-hidden="true"
                />
                <section
                    className={clsx("game-status", {
                        won: isGameWon,
                        lost: isGameLost,
                    })}
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    <h2>You win!</h2>
                    <p>Well done! 🎉</p>
                </section>
            </>
        )
    }

    if (isGameLost) {
        return (
            <section
                className="game-status lost"
                role="status"
                aria-live="polite"
                aria-atomic="true"
            >
                <h2>Game over!</h2>
                <p>
                    You lose! The word was{" "}
                    <strong>{currentWord.toUpperCase()}</strong>.
                </p>
            </section>
        )
    }

    return (
        <section
            className="game-status"
            role="status"
            aria-live="polite"
            aria-atomic="true"
        >
            <h2>Keep going!</h2>
            <p>
                Choose a letter to guess the word. Wrong guesses:{" "}
                {wrongGuessCount}
            </p>
        </section>
    )
}
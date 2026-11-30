import { clsx } from "clsx"

export default function GameStatus({
    currentWord,
    wrongGuessCount,
    isGameWon,
    isGameLost,
}) {
    if (isGameWon) {
        return (
            <section className={clsx("game-status", {
                won: isGameWon,
                lost: isGameLost,
            })}>
                <h2>You win!</h2>
                <p>Well done! 🎉</p>
            </section>
        )
    }

    if (isGameLost) {
        return (
            <section className="game-status lost">
                <h2>Game over!</h2>
                <p>
                    You lose! The word was{" "}
                    <strong>{currentWord.toUpperCase()}</strong>.
                </p>
            </section>
        )
    }

    return (
        <section className="game-status">
            <h2>Keep going!</h2>
            <p>
                Choose a letter to guess the word. Wrong guesses:{" "}
                {wrongGuessCount}
            </p>
        </section>
    )
}
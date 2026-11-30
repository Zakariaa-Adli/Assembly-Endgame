export default function GameStatus({
    currentWord,
    guessedLetters,
    wrongGuessCount,
    isGameWon,
    isGameLost,
    isGameOver,
}) {
    if (isGameWon) {
        return (
            <section className="game-status">
                <h2>You win!</h2>
                <p>Well done! 🎉</p>
            </section>
        )
    }

    if (isGameLost) {
        return (
            <section className="game-status game-over">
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
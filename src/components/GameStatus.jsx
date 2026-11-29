// GameStatus component: shows the current game message/status area.
// For now it shows a temporary "keep going" message.
// Later, this will change based on game state: playing, won, or lost.
export default function GameStatus() {
    return (
        // Section wrapper for the status message
        <section className="game-status">
            {/* Status title */}
            <h2>Keep going!</h2>

            {/* Status description/instruction */}
            <p>Choose a letter to guess the word.</p>
        </section>
    )
}
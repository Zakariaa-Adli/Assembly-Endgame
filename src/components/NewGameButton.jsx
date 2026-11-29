export default function NewGameButton({ onNewGame }) {
    return (
        <button
            className="new-game"
            onClick={onNewGame}
        >
            New Game
        </button>
    )
}
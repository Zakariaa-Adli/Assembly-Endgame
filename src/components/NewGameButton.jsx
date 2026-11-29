// NewGameButton component: renders a button to start/reset the game.
// It receives onNewGame function from App.jsx through props.
// When clicked, it calls that function to reset game state.
export default function NewGameButton({ onNewGame }) {
    return (
        <button
            className="new-game" // CSS class for styling the button
            onClick={onNewGame} // Call the parent's reset/start function on click
        >
            New Game {/* Button label shown to the user */}
        </button>
    )
}
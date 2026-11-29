// Header component: displays the game title and a short description.
// This component has no state and no logic - it only renders static content.
export default function Header() {
    return (
        // <header> is a semantic HTML element for the top section of the page
        <header>
            {/* Main game title */}
            <h1>Assembly: Endgame</h1>

            {/* Short instructions/description for the player */}
            <p>
                Guess the word within 8 attempts to keep
                the programming world safe from Assembly!
            </p>
        </header>
    )
}
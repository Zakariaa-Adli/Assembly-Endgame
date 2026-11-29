// Import the languages data from the data folder.
// "../data/languages" means: go up from components/, then into data/.
import { languages } from "../data/languages"

// LanguageChips component: displays all programming language chips.
// It reads from languages.js and creates one <span> chip per language.
export default function LanguageChips() {
    // Map over the languages array to create an array of JSX elements.
    const languageElements = languages.map(lang => {
        // Build an inline style object using the colors from the data.
        const styles = {
            backgroundColor: lang.backgroundColor, // Chip background color
            color: lang.color, // Chip text color
        }

        return (
            // Each chip is a <span> with its own style and unique key.
            <span
                className="chip" // CSS class for chip styling
                style={styles} // Apply the dynamic background/text colors
                key={lang.name} // Unique key required by React when rendering lists
            >
                {lang.name} {/* Display the language name */}
            </span>
        )
    })

    return (
        // Section that wraps all language chips
        <section className="language-chips">
            {/* Render the array of chip elements */}
            {languageElements}
        </section>
    )
}
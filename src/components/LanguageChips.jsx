import { languages } from "../data/languages"
import { clsx } from "clsx"

export default function LanguageChips({ wrongGuessCount }) {
    const languageElements = languages.map((lang, index) => {
        const isLost = index < wrongGuessCount
        const styles = {
            backgroundColor: lang.backgroundColor,
            color: lang.color,
        }

        return (
            <span
                className={clsx("chip", isLost && "lost")}
                style={styles}
                key={lang.name}
            >
                {lang.name}
            </span>
        )
    })

    return (
        <section className="language-chips">
            {languageElements}
        </section>
    )
}
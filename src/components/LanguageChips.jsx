import { useMemo } from "react"
import { clsx } from "clsx"

import { languages } from "../data/languages"
import { getFarewellText } from "../data/utils"

export default function LanguageChips({ wrongGuessCount, isGameOver }) {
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

    const farewellText = useMemo(() => {
        if (wrongGuessCount === 0 || isGameOver) return null
        const lostLanguage = languages[wrongGuessCount - 1].name
        return getFarewellText(lostLanguage)
    }, [wrongGuessCount, isGameOver])

    return (
        <>
            <section className="language-chips">
                {languageElements}
            </section>
            {farewellText && (
                <p className="farewell" aria-live="polite">
                    {farewellText}
                </p>
            )}
        </>
    )
}
import { languages } from "./languages"

const words = languages.map(lang =>
    lang.name.toLowerCase().replace(".js", "")
)

export function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)]
}
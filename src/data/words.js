const words = [
    "react",
    "python",
    "javascript",
    "typescript",
    "ruby",
    "node",
    "html",
    "css",
    "java",
    "kotlin",
    "swift",
    "golang",
]

export function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)]
}
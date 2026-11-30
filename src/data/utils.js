export function getFarewellText(language) {
    const options = [
        `Farewell, ${language}`,
        `Adios, ${language}`,
        `R.I.P., ${language}`,
        `We'll miss you, ${language}`,
        `Goodbye, ${language}`,
    ]

    const randomIndex = Math.floor(Math.random() * options.length)
    return options[randomIndex]
}
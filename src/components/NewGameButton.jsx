import { useEffect, useRef } from "react"

export default function NewGameButton({ onNewGame }) {
    const buttonRef = useRef(null)

    useEffect(() => {
        buttonRef.current?.focus()
    }, [])

    return (
        <button
            type="button"
            ref={buttonRef}
            className="new-game"
            onClick={onNewGame}
        >
            New Game
        </button>
    )
}
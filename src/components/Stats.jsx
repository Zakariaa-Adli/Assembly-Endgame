export default function Stats({ wins, losses, currentStreak, bestStreak }) {
    const totalGames = wins + losses
    const winRate = totalGames === 0 ? 0 : Math.round((wins / totalGames) * 100)

    return (
        <section className="stats" aria-label="Game statistics">
            <div className="stat">
                <span className="stat-value">{wins}</span>
                <span className="stat-label">Wins</span>
            </div>
            <div className="stat">
                <span className="stat-value">{losses}</span>
                <span className="stat-label">Losses</span>
            </div>
            <div className="stat">
                <span className="stat-value">{winRate}%</span>
                <span className="stat-label">Win rate</span>
            </div>
            <div className="stat">
                <span className="stat-value">{currentStreak}</span>
                <span className="stat-label">Streak</span>
            </div>
            <div className="stat">
                <span className="stat-value">{bestStreak}</span>
                <span className="stat-label">Best streak</span>
            </div>
        </section>
    )
}
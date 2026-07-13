import './Hud.css'

interface HudProps {
  lives: number
  score: number
}

function Hud({ lives, score }: HudProps) {
  return (
    <div className="hud">
      <span className="hud-lives">목숨 {'❤️'.repeat(lives)}</span>
      <span className="hud-score">점수: {score}</span>
    </div>
  )
}

export default Hud

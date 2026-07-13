import './EndOverlay.css'

interface EndOverlayProps {
  title: string
  score: number
  onReturnToMain: () => void
}

function EndOverlay({ title, score, onReturnToMain }: EndOverlayProps) {
  return (
    <div className="end-overlay">
      <p className="end-overlay-title">{title}</p>
      <p className="end-overlay-score">점수: {score}</p>
      <button type="button" onClick={onReturnToMain}>
        메인으로
      </button>
    </div>
  )
}

export default EndOverlay

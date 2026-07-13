import './Player.css'

interface PlayerProps {
  x: number
}

function Player({ x }: PlayerProps) {
  return <div className="player" style={{ left: x }} />
}

export default Player

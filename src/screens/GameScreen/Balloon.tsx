import './Balloon.css'

interface BalloonProps {
  x: number
  y: number
  size: number
  color: string
}

function Balloon({ x, y, size, color }: BalloonProps) {
  return (
    <div
      className="balloon"
      style={{
        left: x,
        bottom: y,
        width: size,
        height: size,
        background: color,
      }}
    />
  )
}

export default Balloon

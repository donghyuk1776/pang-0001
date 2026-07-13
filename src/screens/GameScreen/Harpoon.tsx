import './Harpoon.css'

interface HarpoonProps {
  x: number
  bottom: number
  height: number
}

function Harpoon({ x, bottom, height }: HarpoonProps) {
  return <div className="harpoon" style={{ left: x, bottom, height }} />
}

export default Harpoon

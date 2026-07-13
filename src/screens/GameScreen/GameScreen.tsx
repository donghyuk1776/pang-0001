import { useEffect, useRef, useState } from 'react'
import './GameScreen.css'
import Player from './Player'
import Hud from './Hud'

const STAGE_WIDTH = 800
const PLAYER_WIDTH = 32
const PLAYER_SPEED = 300 // px per second
const INITIAL_LIVES = 3
const INITIAL_SCORE = 0

const LEFT_KEYS = ['arrowleft', 'a']
const RIGHT_KEYS = ['arrowright', 'd']
const CONTROLLED_KEYS = [...LEFT_KEYS, ...RIGHT_KEYS]

function GameScreen() {
  const [playerX, setPlayerX] = useState((STAGE_WIDTH - PLAYER_WIDTH) / 2)
  const pressedKeys = useRef(new Set<string>())

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      if (CONTROLLED_KEYS.includes(key)) {
        event.preventDefault()
        pressedKeys.current.add(key)
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      pressedKeys.current.delete(event.key.toLowerCase())
    }

    const handleBlur = () => {
      pressedKeys.current.clear()
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', handleBlur)

    let animationFrameId: number
    let lastTime = performance.now()

    const tick = (time: number) => {
      const deltaSeconds = (time - lastTime) / 1000
      lastTime = time

      const movingLeft = LEFT_KEYS.some((key) => pressedKeys.current.has(key))
      const movingRight = RIGHT_KEYS.some((key) => pressedKeys.current.has(key))

      if (movingLeft !== movingRight) {
        const direction = movingRight ? 1 : -1
        setPlayerX((x) => {
          const next = x + direction * PLAYER_SPEED * deltaSeconds
          return Math.min(Math.max(next, 0), STAGE_WIDTH - PLAYER_WIDTH)
        })
      }

      animationFrameId = requestAnimationFrame(tick)
    }
    animationFrameId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', handleBlur)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <main className="game-screen">
      <Hud lives={INITIAL_LIVES} score={INITIAL_SCORE} />
      <div className="stage">
        <div className="stage-floor" />
        <Player x={playerX} />
      </div>
    </main>
  )
}

export default GameScreen

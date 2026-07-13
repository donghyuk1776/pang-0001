import { useEffect, useRef, useState } from 'react'
import './GameScreen.css'
import Player from './Player'
import Hud from './Hud'
import Harpoon from './Harpoon'

const STAGE_WIDTH = 800
const STAGE_HEIGHT = 500
const PLAYER_WIDTH = 32
const PLAYER_SPEED = 300 // px per second
const HARPOON_SPEED = 500 // px per second
const LAUNCH_Y = 64 // 플레이어 하단 오프셋(24) + 플레이어 높이(40)
const INITIAL_LIVES = 3
const INITIAL_SCORE = 0

const LEFT_KEYS = ['arrowleft', 'a']
const RIGHT_KEYS = ['arrowright', 'd']
const CONTROLLED_KEYS = [...LEFT_KEYS, ...RIGHT_KEYS]

interface HarpoonState {
  x: number
  tipY: number
}

function GameScreen() {
  const [playerX, setPlayerX] = useState((STAGE_WIDTH - PLAYER_WIDTH) / 2)
  const [harpoon, setHarpoon] = useState<HarpoonState | null>(null)
  const pressedKeys = useRef(new Set<string>())
  const playerXRef = useRef(playerX)

  useEffect(() => {
    playerXRef.current = playerX
  }, [playerX])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      if (CONTROLLED_KEYS.includes(key)) {
        event.preventDefault()
        pressedKeys.current.add(key)
      }

      if (event.code === 'Space') {
        event.preventDefault()
        if (!event.repeat) {
          setHarpoon((current) =>
            current === null
              ? { x: playerXRef.current + PLAYER_WIDTH / 2, tipY: LAUNCH_Y }
              : current,
          )
        }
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

      setHarpoon((current) => {
        if (current === null) return current
        const nextTipY = current.tipY + HARPOON_SPEED * deltaSeconds
        return nextTipY < STAGE_HEIGHT ? { ...current, tipY: nextTipY } : null
      })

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
        {harpoon && (
          <Harpoon
            x={harpoon.x}
            bottom={LAUNCH_Y}
            height={harpoon.tipY - LAUNCH_Y}
          />
        )}
      </div>
    </main>
  )
}

export default GameScreen

import { useEffect, useRef, useState } from 'react'
import './GameScreen.css'
import Player from './Player'
import Hud from './Hud'
import Harpoon from './Harpoon'
import Balloon from './Balloon'
import EndOverlay from './EndOverlay'
import { setHighScoreIfHigher } from '../../highScore'

const STAGE_WIDTH = 800
const STAGE_HEIGHT = 500
const FLOOR_SURFACE_Y = 24 // stage-floor의 윗면 (여기가 실질적인 지면)
const PLAYER_WIDTH = 32
const PLAYER_HEIGHT = 40 // Player.css의 height와 일치해야 함
const PLAYER_SPEED = 300 // px per second
const HARPOON_SPEED = 500 // px per second
const HARPOON_HIT_HALF_WIDTH = 8 // 충돌 판정용 여유폭 (시각적 두께 3px보다 넓게)
const LAUNCH_Y = 64 // 플레이어 하단 오프셋(24) + 플레이어 높이(40)
const GRAVITY = 900 // px per second^2
const BALLOON_SPLIT_SPEED = 140 // px per second
const INITIAL_LIVES = 3
const INITIAL_SCORE = 0

const LEFT_KEYS = ['arrowleft', 'a']
const RIGHT_KEYS = ['arrowright', 'd']
const CONTROLLED_KEYS = [...LEFT_KEYS, ...RIGHT_KEYS]

type BalloonTier = 'large' | 'medium' | 'small' | 'tiny'

const BALLOON_TIERS: Record<
  BalloonTier,
  { size: number; launchVy: number; color: string; next: BalloonTier | null; points: number }
> = {
  large: { size: 48, launchVy: 480, color: '#e63946', next: 'medium', points: 100 },
  medium: { size: 36, launchVy: 400, color: '#f4a261', next: 'small', points: 200 },
  small: { size: 26, launchVy: 320, color: '#f6d55c', next: 'tiny', points: 300 },
  tiny: { size: 16, launchVy: 240, color: '#ffe08a', next: null, points: 500 },
}

type GameStatus = 'playing' | 'gameover' | 'clear'

interface HarpoonState {
  x: number
  tipY: number
}

interface BalloonState {
  id: number
  tier: BalloonTier
  size: number
  color: string
  x: number
  y: number
  vx: number
  vy: number
}

type IdGenerator = () => number

interface GameState {
  playerX: number
  harpoon: HarpoonState | null
  balloons: BalloonState[]
  lives: number
  score: number
  status: GameStatus
}

function createBalloon(
  genId: IdGenerator,
  tier: BalloonTier,
  centerX: number,
  y: number,
  vx: number,
): BalloonState {
  const { size, launchVy, color } = BALLOON_TIERS[tier]
  return {
    id: genId(),
    tier,
    size,
    color,
    x: centerX - size / 2,
    y,
    vx,
    vy: launchVy,
  }
}

function createInitialBalloons(genId: IdGenerator): BalloonState[] {
  return [
    createBalloon(genId, 'large', 220, FLOOR_SURFACE_Y, 120),
    createBalloon(genId, 'large', 580, FLOOR_SURFACE_Y, -120),
  ]
}

function createInitialGameState(genId: IdGenerator): GameState {
  return {
    playerX: (STAGE_WIDTH - PLAYER_WIDTH) / 2,
    harpoon: null,
    balloons: createInitialBalloons(genId),
    lives: INITIAL_LIVES,
    score: INITIAL_SCORE,
    status: 'playing',
  }
}

function stepBalloon(balloon: BalloonState, deltaSeconds: number): BalloonState {
  let vy = balloon.vy - GRAVITY * deltaSeconds
  let x = balloon.x + balloon.vx * deltaSeconds
  let y = balloon.y + vy * deltaSeconds
  let vx = balloon.vx

  const minX = 0
  const maxX = STAGE_WIDTH - balloon.size
  if (x < minX) {
    x = minX + (minX - x)
    vx = -vx
  } else if (x > maxX) {
    x = maxX - (x - maxX)
    vx = -vx
  }

  const minY = FLOOR_SURFACE_Y
  const maxY = STAGE_HEIGHT - balloon.size
  if (y < minY) {
    y = minY + (minY - y)
    vy = -vy
  } else if (y > maxY) {
    y = maxY - (y - maxY)
    vy = -vy
  }

  return { ...balloon, x, y, vx, vy }
}

function isHitByHarpoon(balloon: BalloonState, harpoon: HarpoonState): boolean {
  const balloonLeft = balloon.x
  const balloonRight = balloon.x + balloon.size
  const balloonBottom = balloon.y
  const balloonTop = balloon.y + balloon.size

  const harpoonLeft = harpoon.x - HARPOON_HIT_HALF_WIDTH
  const harpoonRight = harpoon.x + HARPOON_HIT_HALF_WIDTH

  const horizontalOverlap = balloonRight > harpoonLeft && balloonLeft < harpoonRight
  const verticalOverlap = balloonTop > LAUNCH_Y && balloonBottom < harpoon.tipY

  return horizontalOverlap && verticalOverlap
}

function isPlayerHitByBalloon(playerX: number, balloon: BalloonState): boolean {
  const playerLeft = playerX
  const playerRight = playerX + PLAYER_WIDTH
  const playerBottom = FLOOR_SURFACE_Y
  const playerTop = FLOOR_SURFACE_Y + PLAYER_HEIGHT

  const balloonLeft = balloon.x
  const balloonRight = balloon.x + balloon.size
  const balloonBottom = balloon.y
  const balloonTop = balloon.y + balloon.size

  return (
    balloonRight > playerLeft &&
    balloonLeft < playerRight &&
    balloonTop > playerBottom &&
    balloonBottom < playerTop
  )
}

function splitBalloon(genId: IdGenerator, balloon: BalloonState): BalloonState[] {
  const nextTier = BALLOON_TIERS[balloon.tier].next
  if (nextTier === null) return []

  const centerX = balloon.x + balloon.size / 2
  return [
    createBalloon(genId, nextTier, centerX, balloon.y, BALLOON_SPLIT_SPEED),
    createBalloon(genId, nextTier, centerX, balloon.y, -BALLOON_SPLIT_SPEED),
  ]
}

interface GameScreenProps {
  onReturnToMain: () => void
}

function GameScreen({ onReturnToMain }: GameScreenProps) {
  const nextBalloonId = useRef(0)
  const genBalloonId: IdGenerator = () => nextBalloonId.current++
  const [gameState, setGameState] = useState<GameState>(() =>
    createInitialGameState(genBalloonId),
  )
  const pressedKeys = useRef(new Set<string>())

  useEffect(() => {
    if (gameState.status !== 'playing') {
      setHighScoreIfHigher(gameState.score)
    }
  }, [gameState.status, gameState.score])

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
          setGameState((prev) => {
            if (prev.status !== 'playing' || prev.harpoon !== null) return prev
            return {
              ...prev,
              harpoon: { x: prev.playerX + PLAYER_WIDTH / 2, tipY: LAUNCH_Y },
            }
          })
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

      setGameState((prev) => {
        if (prev.status !== 'playing') return prev

        const movingLeft = LEFT_KEYS.some((key) => pressedKeys.current.has(key))
        const movingRight = RIGHT_KEYS.some((key) => pressedKeys.current.has(key))

        let nextPlayerX = prev.playerX
        if (movingLeft !== movingRight) {
          const direction = movingRight ? 1 : -1
          nextPlayerX = Math.min(
            Math.max(prev.playerX + direction * PLAYER_SPEED * deltaSeconds, 0),
            STAGE_WIDTH - PLAYER_WIDTH,
          )
        }

        let nextHarpoon = prev.harpoon
        if (nextHarpoon) {
          const nextTipY = nextHarpoon.tipY + HARPOON_SPEED * deltaSeconds
          nextHarpoon = nextTipY < STAGE_HEIGHT ? { ...nextHarpoon, tipY: nextTipY } : null
        }

        let nextBalloons = prev.balloons.map((balloon) => stepBalloon(balloon, deltaSeconds))
        let nextScore = prev.score

        if (nextHarpoon) {
          const hitIndex = nextBalloons.findIndex((balloon) =>
            isHitByHarpoon(balloon, nextHarpoon!),
          )
          if (hitIndex !== -1) {
            const hitBalloon = nextBalloons[hitIndex]
            nextScore += BALLOON_TIERS[hitBalloon.tier].points
            nextBalloons = [
              ...nextBalloons.slice(0, hitIndex),
              ...nextBalloons.slice(hitIndex + 1),
              ...splitBalloon(genBalloonId, hitBalloon),
            ]
            nextHarpoon = null
          }
        }

        if (nextBalloons.length === 0) {
          return {
            playerX: nextPlayerX,
            harpoon: nextHarpoon,
            balloons: nextBalloons,
            lives: prev.lives,
            score: nextScore,
            status: 'clear',
          }
        }

        const hitByBalloon = nextBalloons.some((balloon) =>
          isPlayerHitByBalloon(nextPlayerX, balloon),
        )
        if (hitByBalloon) {
          const nextLives = prev.lives - 1
          if (nextLives <= 0) {
            return {
              playerX: nextPlayerX,
              harpoon: nextHarpoon,
              balloons: nextBalloons,
              lives: 0,
              score: nextScore,
              status: 'gameover',
            }
          }
          return {
            ...createInitialGameState(genBalloonId),
            lives: nextLives,
            score: nextScore,
          }
        }

        return {
          playerX: nextPlayerX,
          harpoon: nextHarpoon,
          balloons: nextBalloons,
          lives: prev.lives,
          score: nextScore,
          status: 'playing',
        }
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

  const { playerX, harpoon, balloons, lives, score, status } = gameState

  return (
    <main className="game-screen">
      <Hud lives={lives} score={score} />
      <div className="stage">
        <div className="stage-floor" />
        <Player x={playerX} />
        {harpoon && (
          <Harpoon x={harpoon.x} bottom={LAUNCH_Y} height={harpoon.tipY - LAUNCH_Y} />
        )}
        {balloons.map((balloon) => (
          <Balloon
            key={balloon.id}
            x={balloon.x}
            y={balloon.y}
            size={balloon.size}
            color={balloon.color}
          />
        ))}
        {status === 'gameover' && (
          <EndOverlay title="게임 오버" score={score} onReturnToMain={onReturnToMain} />
        )}
        {status === 'clear' && (
          <EndOverlay title="Mission 1 클리어!" score={score} onReturnToMain={onReturnToMain} />
        )}
      </div>
    </main>
  )
}

export default GameScreen

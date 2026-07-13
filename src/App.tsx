import { useState } from 'react'
import MainScreen from './screens/MainScreen/MainScreen'
import GameScreen from './screens/GameScreen/GameScreen'
import ExitScreen from './screens/ExitScreen/ExitScreen'
import { getHighScore } from './highScore'

type Screen = 'main' | 'game' | 'exited'

function App() {
  const [screen, setScreen] = useState<Screen>('main')
  const [highScore, setHighScore] = useState(() => getHighScore())

  if (screen === 'game') {
    return (
      <GameScreen
        onReturnToMain={() => {
          setHighScore(getHighScore())
          setScreen('main')
        }}
      />
    )
  }

  if (screen === 'exited') {
    return <ExitScreen />
  }

  return (
    <MainScreen
      highScore={highScore}
      onStart={() => setScreen('game')}
      onExit={() => setScreen('exited')}
    />
  )
}

export default App

import { useState } from 'react'
import MainScreen from './screens/MainScreen/MainScreen'
import GameScreen from './screens/GameScreen/GameScreen'
import ExitScreen from './screens/ExitScreen/ExitScreen'

type Screen = 'main' | 'game' | 'exited'

function App() {
  const [screen, setScreen] = useState<Screen>('main')

  if (screen === 'game') {
    return <GameScreen />
  }

  if (screen === 'exited') {
    return <ExitScreen />
  }

  return (
    <MainScreen
      onStart={() => setScreen('game')}
      onExit={() => setScreen('exited')}
    />
  )
}

export default App

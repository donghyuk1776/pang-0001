import './GameScreen.css'
import Player from './Player'

function GameScreen() {
  return (
    <main className="game-screen">
      <div className="stage">
        <div className="stage-floor" />
        <Player />
      </div>
    </main>
  )
}

export default GameScreen

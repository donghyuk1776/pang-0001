import './MainScreen.css'

const TITLE = 'PANG'
const DESCRIPTION = '풍선을 작살로 터뜨려 모두 제거하세요!'
const CONTROLS_HINT = '← → 이동 · Space 발사'

interface MainScreenProps {
  onStart: () => void
  onExit: () => void
}

function MainScreen({ onStart, onExit }: MainScreenProps) {
  return (
    <main className="main-screen">
      <h1>{TITLE}</h1>
      <p className="description">{DESCRIPTION}</p>
      <p className="controls-hint">{CONTROLS_HINT}</p>
      <div className="main-screen-actions">
        <button type="button" className="start-button" onClick={onStart}>
          시작하기
        </button>
        <button type="button" className="exit-button" onClick={onExit}>
          종료하기
        </button>
      </div>
    </main>
  )
}

export default MainScreen

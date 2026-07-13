const HIGH_SCORE_KEY = 'pang-high-score'

export function getHighScore(): number {
  const raw = localStorage.getItem(HIGH_SCORE_KEY)
  const parsed = raw === null ? 0 : Number(raw)
  return Number.isFinite(parsed) ? parsed : 0
}

export function setHighScoreIfHigher(score: number): number {
  const current = getHighScore()
  if (score > current) {
    localStorage.setItem(HIGH_SCORE_KEY, String(score))
    return score
  }
  return current
}

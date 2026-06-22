import { HIGH_SCORE_KEY } from '../config'

export class ScoreManager {
  score = 0
  orbsCollected = 0
  distanceScore = 0
  highScore: number

  constructor() {
    this.highScore = Number.parseInt(
      localStorage.getItem(HIGH_SCORE_KEY) ?? '0',
      10,
    )
  }

  get total(): number {
    return this.score + this.distanceScore
  }

  addOrbPoints(points: number): void {
    this.score += points
    this.orbsCollected += 1
  }

  addDistancePoints(points: number): void {
    this.distanceScore += points
  }

  updateHighScore(): boolean {
    if (this.total > this.highScore) {
      this.highScore = this.total
      localStorage.setItem(HIGH_SCORE_KEY, String(this.highScore))
      return true
    }
    return false
  }

  reset(): void {
    this.score = 0
    this.orbsCollected = 0
    this.distanceScore = 0
  }
}

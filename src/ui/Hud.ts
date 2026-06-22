import Phaser from 'phaser'
import type { ScoreManager } from '../systems/ScoreManager'

export class Hud {
  private readonly scoreText: Phaser.GameObjects.Text
  private readonly highScoreText: Phaser.GameObjects.Text
  private readonly timerText: Phaser.GameObjects.Text
  private readonly scoreManager: ScoreManager
  private displayedScore = 0

  constructor(scene: Phaser.Scene, scoreManager: ScoreManager) {
    this.scoreManager = scoreManager
    const style: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'Consolas, monospace',
      fontSize: '18px',
      color: '#e0f7ff',
      stroke: '#001122',
      strokeThickness: 3,
    }

    this.scoreText = scene.add
      .text(16, 12, 'SCORE 0', style)
      .setScrollFactor(0)
      .setDepth(500)

    this.highScoreText = scene.add
      .text(16, 36, `BEST ${scoreManager.highScore}`, {
        ...style,
        fontSize: '14px',
        color: '#88aacc',
      })
      .setScrollFactor(0)
      .setDepth(500)

    this.timerText = scene.add
      .text(scene.scale.width - 16, 12, '00:00', style)
      .setOrigin(1, 0)
      .setScrollFactor(0)
      .setDepth(500)
  }

  update(elapsedSeconds: number): void {
    const target = this.scoreManager.total
    if (this.displayedScore !== target) {
      this.displayedScore = Phaser.Math.Linear(
        this.displayedScore,
        target,
        0.2,
      )
      if (Math.abs(this.displayedScore - target) < 1) {
        this.displayedScore = target
      }
    }

    this.scoreText.setText(`SCORE ${Math.floor(this.displayedScore)}`)
    this.highScoreText.setText(`BEST ${this.scoreManager.highScore}`)

    const mins = Math.floor(elapsedSeconds / 60)
    const secs = Math.floor(elapsedSeconds % 60)
    this.timerText.setText(
      `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
    )
  }
}

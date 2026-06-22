import Phaser from 'phaser'
import { GAME_HEIGHT, GAME_WIDTH } from '../config'
import { ParallaxBackground } from '../ui/ParallaxBackground'

interface GameOverData {
  score: number
  orbs: number
  time: number
  isNewHighScore: boolean
  highScore: number
}

export class GameOverScene extends Phaser.Scene {
  private parallax?: ParallaxBackground

  constructor() {
    super({ key: 'GameOver' })
  }

  create(data: GameOverData): void {
    this.parallax = new ParallaxBackground(this)

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.22, 'DRIFT ENDED', {
        fontFamily: 'Consolas, monospace',
        fontSize: '44px',
        color: '#ff6688',
        stroke: '#220011',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(10)

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.38, `SCORE  ${data.score}`, {
        fontFamily: 'Consolas, monospace',
        fontSize: '32px',
        color: '#e0f7ff',
      })
      .setOrigin(0.5)
      .setDepth(10)

    const mins = Math.floor(data.time / 60)
    const secs = Math.floor(data.time % 60)
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`

    this.add
      .text(
        GAME_WIDTH / 2,
        GAME_HEIGHT * 0.48,
        `TIME ${timeStr}   ORBS ${data.orbs}`,
        {
          fontFamily: 'Consolas, monospace',
          fontSize: '16px',
          color: '#88aacc',
        },
      )
      .setOrigin(0.5)
      .setDepth(10)

    const bestLabel = data.isNewHighScore
      ? `NEW BEST! ${data.highScore}`
      : `BEST ${data.highScore}`

    const bestText = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.58, bestLabel, {
        fontFamily: 'Consolas, monospace',
        fontSize: data.isNewHighScore ? '22px' : '18px',
        color: data.isNewHighScore ? '#ffee55' : '#668899',
      })
      .setOrigin(0.5)
      .setDepth(10)

    if (data.isNewHighScore) {
      this.tweens.add({
        targets: bestText,
        scale: { from: 1, to: 1.12 },
        duration: 500,
        yoyo: true,
        repeat: -1,
      })
    }

    const retry = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.72, 'SPACE — RETRY', {
        fontFamily: 'Consolas, monospace',
        fontSize: '18px',
        color: '#ffee55',
      })
      .setOrigin(0.5)
      .setDepth(10)

    this.tweens.add({
      targets: retry,
      alpha: { from: 0.4, to: 1 },
      duration: 700,
      yoyo: true,
      repeat: -1,
    })

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.82, 'ESC — MENU', {
        fontFamily: 'Consolas, monospace',
        fontSize: '14px',
        color: '#668899',
      })
      .setOrigin(0.5)
      .setDepth(10)

    this.input.keyboard?.once('keydown-SPACE', () => this.scene.start('Game'))
    this.input.keyboard?.once('keydown-ESC', () => this.scene.start('MainMenu'))
    this.input.once('pointerdown', () => this.scene.start('Game'))
  }

  update(): void {
    this.parallax?.update()
  }
}

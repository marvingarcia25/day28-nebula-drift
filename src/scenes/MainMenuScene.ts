import Phaser from 'phaser'
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config'
import { ScoreManager } from '../systems/ScoreManager'
import { ParallaxBackground } from '../ui/ParallaxBackground'

export class MainMenuScene extends Phaser.Scene {
  private parallax?: ParallaxBackground

  constructor() {
    super({ key: 'MainMenu' })
  }

  create(): void {
    const scoreManager = new ScoreManager()
    this.parallax = new ParallaxBackground(this)

    const title = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.32, 'NEBULA DRIFT', {
        fontFamily: 'Consolas, monospace',
        fontSize: '52px',
        color: '#e0f7ff',
        stroke: '#004466',
        strokeThickness: 6,
      })
      .setOrigin(0.5)
      .setDepth(10)

    this.tweens.add({
      targets: title,
      scale: { from: 0.95, to: 1.05 },
      duration: 1800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.46, 'Dodge asteroids. Collect energy.', {
        fontFamily: 'Consolas, monospace',
        fontSize: '16px',
        color: '#88bbdd',
      })
      .setOrigin(0.5)
      .setDepth(10)

    const prompt = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.62, 'PRESS SPACE TO START', {
        fontFamily: 'Consolas, monospace',
        fontSize: '20px',
        color: '#ffee55',
      })
      .setOrigin(0.5)
      .setDepth(10)

    this.tweens.add({
      targets: prompt,
      alpha: { from: 0.3, to: 1 },
      duration: 800,
      yoyo: true,
      repeat: -1,
    })

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.74, 'WASD / Arrows / Click to move', {
        fontFamily: 'Consolas, monospace',
        fontSize: '14px',
        color: '#668899',
      })
      .setOrigin(0.5)
      .setDepth(10)

    if (scoreManager.highScore > 0) {
      this.add
        .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.84, `BEST ${scoreManager.highScore}`, {
          fontFamily: 'Consolas, monospace',
          fontSize: '16px',
          color: '#ff66cc',
        })
        .setOrigin(0.5)
        .setDepth(10)
    }

    const shipPreview = this.add
      .image(GAME_WIDTH / 2, GAME_HEIGHT * 0.52, 'ship')
      .setScale(1.5)
      .setAlpha(0.9)
      .setDepth(10)

    this.tweens.add({
      targets: shipPreview,
      y: shipPreview.y - 8,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })

    this.add.particles(GAME_WIDTH / 2, GAME_HEIGHT * 0.52 + 20, 'particle', {
      speed: { min: 10, max: 40 },
      scale: { start: 0.4, end: 0 },
      alpha: { start: 0.7, end: 0 },
      lifespan: 500,
      tint: [COLORS.ship, COLORS.shipGlow],
      blendMode: Phaser.BlendModes.ADD,
      frequency: 60,
      follow: shipPreview,
      followOffset: { x: 0, y: 16 },
    })

    this.input.keyboard?.once('keydown-SPACE', () => this.startGame())
    this.input.once('pointerdown', () => this.startGame())
  }

  update(): void {
    this.parallax?.update()
  }

  private startGame(): void {
    this.scene.start('Game')
  }
}

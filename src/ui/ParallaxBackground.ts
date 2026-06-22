import Phaser from 'phaser'
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config'

export class ParallaxBackground {
  private readonly layers: Phaser.GameObjects.TileSprite[] = []
  private readonly nebula: Phaser.GameObjects.Graphics

  constructor(scene: Phaser.Scene) {
    this.nebula = scene.add.graphics().setDepth(-10)
    this.drawNebula()

    const configs = [
      { speed: 0.15, alpha: 0.35, scale: 0.5 },
      { speed: 0.35, alpha: 0.55, scale: 0.75 },
      { speed: 0.6, alpha: 0.85, scale: 1 },
    ]

    for (const config of configs) {
      const layer = scene.add
        .tileSprite(0, 0, GAME_WIDTH, GAME_HEIGHT, 'star')
        .setOrigin(0)
        .setAlpha(config.alpha)
        .setScale(config.scale)
        .setDepth(-5 + configs.indexOf(config))
      this.layers.push(layer)
      ;(layer as Phaser.GameObjects.TileSprite & { scrollSpeed: number }).scrollSpeed =
        config.speed
    }
  }

  update(): void {
    for (const layer of this.layers) {
      const scrollLayer = layer as Phaser.GameObjects.TileSprite & {
        scrollSpeed: number
      }
      layer.tilePositionY += scrollLayer.scrollSpeed
      layer.tilePositionX += scrollLayer.scrollSpeed * 0.3
    }
  }

  private drawNebula(): void {
    this.nebula.fillGradientStyle(
      COLORS.nebula1,
      COLORS.nebula2,
      COLORS.background,
      COLORS.background,
      0.6,
    )
    this.nebula.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)

    this.nebula.fillStyle(COLORS.accent, 0.08)
    this.nebula.fillCircle(GAME_WIDTH * 0.25, GAME_HEIGHT * 0.35, 180)
    this.nebula.fillStyle(COLORS.nebula2, 0.12)
    this.nebula.fillCircle(GAME_WIDTH * 0.75, GAME_HEIGHT * 0.65, 220)
  }
}

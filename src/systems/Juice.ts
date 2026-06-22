import Phaser from 'phaser'

export class Juice {
  private flash?: Phaser.GameObjects.Rectangle
  private readonly scene: Phaser.Scene

  constructor(scene: Phaser.Scene) {
    this.scene = scene
  }

  shakeCamera(intensity = 0.01, duration = 200): void {
    this.scene.cameras.main.shake(duration, intensity)
  }

  flashScreen(color = 0xffffff, alpha = 0.35, duration = 120): void {
    const { width, height } = this.scene.cameras.main

    if (!this.flash) {
      this.flash = this.scene.add
        .rectangle(width / 2, height / 2, width, height, color, alpha)
        .setScrollFactor(0)
        .setDepth(1000)
    }

    this.flash.setFillStyle(color, alpha).setVisible(true)
    this.scene.tweens.add({
      targets: this.flash,
      alpha: 0,
      duration,
      onComplete: () => {
        this.flash?.setVisible(false)
      },
    })
  }

  hitStop(durationMs = 150): void {
    this.scene.time.timeScale = 0.15
    this.scene.physics.world.timeScale = 0.15

    this.scene.time.delayedCall(durationMs, () => {
      this.scene.time.timeScale = 1
      this.scene.physics.world.timeScale = 1
    })
  }

  spawnBurst(
    x: number,
    y: number,
    color: number,
    count = 12,
    speed = 120,
  ): void {
    const emitter = this.scene.add.particles(x, y, 'particle', {
      speed: { min: speed * 0.4, max: speed },
      scale: { start: 0.8, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: { min: 300, max: 600 },
      tint: color,
      blendMode: Phaser.BlendModes.ADD,
      emitting: false,
    })

    emitter.explode(count)
    this.scene.time.delayedCall(700, () => emitter.destroy())
  }

  floatingText(x: number, y: number, text: string, color = '#ffee55'): void {
    const label = this.scene.add
      .text(x, y, text, {
        fontFamily: 'Consolas, monospace',
        fontSize: '18px',
        color,
        stroke: '#000000',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(900)

    this.scene.tweens.add({
      targets: label,
      y: y - 40,
      alpha: 0,
      duration: 700,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    })
  }
}

import Phaser from 'phaser'
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config'
import type { Player } from './Player'

export class EnergyOrb extends Phaser.Physics.Arcade.Sprite {
  private readonly pulseTween: Phaser.Tweens.Tween
  private readonly magnetRadius = 90

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'orb')

    scene.add.existing(this)
    scene.physics.add.existing(this)

    this.setDepth(12)
    this.setCircle(10)
    this.setVelocity(
      Phaser.Math.Between(-40, 40),
      Phaser.Math.Between(-40, 40),
    )

    this.pulseTween = scene.tweens.add({
      targets: this,
      scale: { from: 0.85, to: 1.15 },
      alpha: { from: 0.85, to: 1 },
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    })
  }

  preUpdate(_time: number, _delta: number): void {
    super.preUpdate(_time, _delta)

    if (
      this.x < -60 ||
      this.x > GAME_WIDTH + 60 ||
      this.y < -60 ||
      this.y > GAME_HEIGHT + 60
    ) {
      this.destroy()
    }
  }

  applyMagnet(player: Player): void {
    const dist = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y)
    if (dist > this.magnetRadius) return

    const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y)
    const pull = (1 - dist / this.magnetRadius) * 180
    const body = this.body as Phaser.Physics.Arcade.Body
    body.velocity.x += Math.cos(angle) * pull * 0.05
    body.velocity.y += Math.sin(angle) * pull * 0.05
  }

  destroy(fromScene?: boolean): void {
    this.pulseTween.stop()
    super.destroy(fromScene)
  }
}

export function createOrbGlow(scene: Phaser.Scene, orb: EnergyOrb): Phaser.GameObjects.Arc {
  return scene.add
    .circle(orb.x, orb.y, 16, COLORS.orbGlow, 0.15)
    .setBlendMode(Phaser.BlendModes.ADD)
    .setDepth(11)
}

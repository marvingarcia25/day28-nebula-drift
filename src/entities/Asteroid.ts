import Phaser from 'phaser'
import { GAME_HEIGHT, GAME_WIDTH } from '../config'

const ASTEROID_KEYS = ['asteroid-sm', 'asteroid-md', 'asteroid-lg'] as const

export class Asteroid extends Phaser.Physics.Arcade.Sprite {
  private spin = 0

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    target: Phaser.Types.Math.Vector2Like,
  ) {
    const key = Phaser.Utils.Array.GetRandom([...ASTEROID_KEYS])
    super(scene, x, y, key)

    scene.add.existing(this)
    scene.physics.add.existing(this)

    this.setDepth(10)
    this.setCircle(this.width * 0.35)
    this.spin = Phaser.Math.Between(-80, 80)

    const angle = Phaser.Math.Angle.Between(x, y, target.x, target.y)
    const speed = Phaser.Math.Between(80, 140)
    this.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed)
  }

  setSpeedMultiplier(multiplier: number): void {
    const body = this.body as Phaser.Physics.Arcade.Body
    body.velocity.scale(multiplier)
  }

  preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta)
    this.angle += this.spin * (delta / 1000)

    if (
      this.x < -80 ||
      this.x > GAME_WIDTH + 80 ||
      this.y < -80 ||
      this.y > GAME_HEIGHT + 80
    ) {
      this.destroy()
    }
  }
}

export function randomEdgeSpawn(): { x: number; y: number } {
  const edge = Phaser.Math.Between(0, 3)
  const margin = 40

  switch (edge) {
    case 0:
      return { x: Phaser.Math.Between(0, GAME_WIDTH), y: -margin }
    case 1:
      return { x: GAME_WIDTH + margin, y: Phaser.Math.Between(0, GAME_HEIGHT) }
    case 2:
      return { x: Phaser.Math.Between(0, GAME_WIDTH), y: GAME_HEIGHT + margin }
    default:
      return { x: -margin, y: Phaser.Math.Between(0, GAME_HEIGHT) }
  }
}

import Phaser from 'phaser'
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config'

export class Player extends Phaser.Physics.Arcade.Sprite {
  private readonly cursors: Phaser.Types.Input.Keyboard.CursorKeys
  private readonly wasd: {
    W: Phaser.Input.Keyboard.Key
    A: Phaser.Input.Keyboard.Key
    S: Phaser.Input.Keyboard.Key
    D: Phaser.Input.Keyboard.Key
  }
  private readonly maxSpeed = 320
  private readonly acceleration = 900
  private readonly drag = 680
  private speedBoostUntil = 0
  private trail?: Phaser.GameObjects.Particles.ParticleEmitter

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'ship')

    scene.add.existing(this)
    scene.physics.add.existing(this)

    this.setCollideWorldBounds(true)
    this.setDepth(20)
    this.setDamping(true)
    this.setDrag(this.drag)
    this.setMaxVelocity(this.maxSpeed, this.maxSpeed)
    this.setCircle(10, 6, 10)

    this.cursors = scene.input.keyboard!.createCursorKeys()
    this.wasd = scene.input.keyboard!.addKeys('W,A,S,D') as {
      W: Phaser.Input.Keyboard.Key
      A: Phaser.Input.Keyboard.Key
      S: Phaser.Input.Keyboard.Key
      D: Phaser.Input.Keyboard.Key
    }

    this.trail = scene.add.particles(0, 0, 'particle', {
      speed: { min: 20, max: 60 },
      scale: { start: 0.5, end: 0 },
      alpha: { start: 0.8, end: 0 },
      lifespan: 350,
      tint: [COLORS.ship, COLORS.shipGlow],
      blendMode: Phaser.BlendModes.ADD,
      frequency: 30,
      follow: this,
      followOffset: { x: 0, y: 14 },
    })
    this.trail.setDepth(19)
  }

  preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta)
    this.handleInput()
    this.updateRotation()
  }

  applySpeedBoost(durationMs = 800): void {
    this.speedBoostUntil = this.scene.time.now + durationMs
    this.setMaxVelocity(this.maxSpeed * 1.35, this.maxSpeed * 1.35)
  }

  destroy(fromScene?: boolean): void {
    this.trail?.destroy()
    super.destroy(fromScene)
  }

  private handleInput(): void {
    let ax = 0
    let ay = 0

    if (this.cursors.left.isDown || this.wasd.A.isDown) ax -= 1
    if (this.cursors.right.isDown || this.wasd.D.isDown) ax += 1
    if (this.cursors.up.isDown || this.wasd.W.isDown) ay -= 1
    if (this.cursors.down.isDown || this.wasd.S.isDown) ay += 1

    const pointer = this.scene.input.activePointer
    if (pointer.isDown) {
      const dx = pointer.worldX - this.x
      const dy = pointer.worldY - this.y
      const dist = Math.hypot(dx, dy)
      if (dist > 24) {
        ax += dx / dist
        ay += dy / dist
      }
    }

    if (ax !== 0 || ay !== 0) {
      const len = Math.hypot(ax, ay)
      ax /= len
      ay /= len
      this.setAcceleration(ax * this.acceleration, ay * this.acceleration)
    } else {
      this.setAcceleration(0, 0)
    }

    if (this.scene.time.now > this.speedBoostUntil) {
      this.setMaxVelocity(this.maxSpeed, this.maxSpeed)
    }
  }

  private updateRotation(): void {
    const body = this.body as Phaser.Physics.Arcade.Body
    if (body.velocity.length() > 40) {
      this.rotation = body.velocity.angle() + Math.PI / 2
    }
  }
}

export function clampToWorld(sprite: Phaser.GameObjects.GameObject): void {
  const body = (sprite as Phaser.Physics.Arcade.Sprite).body as
    | Phaser.Physics.Arcade.Body
    | null
  if (!body) return

  body.x = Phaser.Math.Clamp(body.x, 16, GAME_WIDTH - 16)
  body.y = Phaser.Math.Clamp(body.y, 16, GAME_HEIGHT - 16)
}

import Phaser from 'phaser'
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config'
import { Asteroid } from '../entities/Asteroid'
import { EnergyOrb } from '../entities/EnergyOrb'
import { Player } from '../entities/Player'
import { Difficulty } from '../systems/Difficulty'
import { Juice } from '../systems/Juice'
import { ScoreManager } from '../systems/ScoreManager'
import { Spawner } from '../systems/Spawner'
import { Hud } from '../ui/Hud'
import { ParallaxBackground } from '../ui/ParallaxBackground'

export class GameScene extends Phaser.Scene {
  private player!: Player
  private asteroids!: Phaser.Physics.Arcade.Group
  private orbs!: Phaser.Physics.Arcade.Group
  private spawner!: Spawner
  private difficulty!: Difficulty
  private scoreManager!: ScoreManager
  private juice!: Juice
  private hud!: Hud
  private parallax!: ParallaxBackground
  private isDead = false

  constructor() {
    super({ key: 'Game' })
  }

  create(): void {
    this.isDead = false
    this.difficulty = new Difficulty()
    this.scoreManager = new ScoreManager()
    this.juice = new Juice(this)
    this.parallax = new ParallaxBackground(this)

    this.physics.world.setBounds(0, 0, GAME_WIDTH, GAME_HEIGHT)

    this.player = new Player(this, GAME_WIDTH / 2, GAME_HEIGHT / 2)

    this.asteroids = this.physics.add.group({
      classType: Asteroid,
      runChildUpdate: true,
    })

    this.orbs = this.physics.add.group({
      classType: EnergyOrb,
      runChildUpdate: true,
    })

    this.spawner = new Spawner(
      this,
      this.player,
      this.asteroids,
      this.orbs,
      this.difficulty,
    )
    this.spawner.start()

    this.physics.add.overlap(
      this.player,
      this.orbs,
      (_player, orb) => this.collectOrb(orb as EnergyOrb),
      undefined,
      this,
    )

    this.physics.add.overlap(
      this.player,
      this.asteroids,
      () => this.handleDeath(),
      undefined,
      this,
    )

    this.hud = new Hud(this, this.scoreManager)
  }

  update(_time: number, delta: number): void {
    if (this.isDead) return

    this.parallax.update()
    this.difficulty.update(delta)
    this.spawner.update()

    const distancePoints = Math.floor(delta * 0.04)
    this.scoreManager.addDistancePoints(distancePoints)

    this.hud.update(this.difficulty.elapsedSeconds)
  }

  private collectOrb(orb: EnergyOrb): void {
    if (this.isDead) return

    this.juice.spawnBurst(orb.x, orb.y, COLORS.orb, 16, 100)
    this.juice.floatingText(orb.x, orb.y, '+100')
    this.juice.shakeCamera(0.004, 80)

    this.scoreManager.addOrbPoints(100)
    this.player.applySpeedBoost()
    orb.destroy()
  }

  private handleDeath(): void {
    if (this.isDead) return
    this.isDead = true

    this.spawner.stop()
    this.juice.spawnBurst(this.player.x, this.player.y, COLORS.shipGlow, 24, 180)
    this.juice.spawnBurst(this.player.x, this.player.y, COLORS.accent, 16, 140)
    this.juice.shakeCamera(0.02, 400)
    this.juice.flashScreen(0xff3366, 0.45, 250)
    this.juice.hitStop(180)

    this.player.setVisible(false)
    this.player.disableBody(true, true)

    const isNewHighScore = this.scoreManager.updateHighScore()

    this.time.delayedCall(600, () => {
      this.scene.start('GameOver', {
        score: this.scoreManager.total,
        orbs: this.scoreManager.orbsCollected,
        time: this.difficulty.elapsedSeconds,
        isNewHighScore,
        highScore: this.scoreManager.highScore,
      })
    })
  }
}

import Phaser from 'phaser'
import { Asteroid, randomEdgeSpawn } from '../entities/Asteroid'
import { EnergyOrb } from '../entities/EnergyOrb'
import type { Player } from '../entities/Player'
import type { Difficulty } from './Difficulty'

export class Spawner {
  private asteroidTimer?: Phaser.Time.TimerEvent
  private orbTimer?: Phaser.Time.TimerEvent
  private readonly scene: Phaser.Scene
  private readonly player: Player
  private readonly asteroids: Phaser.Physics.Arcade.Group
  private readonly orbs: Phaser.Physics.Arcade.Group
  private readonly difficulty: Difficulty

  constructor(
    scene: Phaser.Scene,
    player: Player,
    asteroids: Phaser.Physics.Arcade.Group,
    orbs: Phaser.Physics.Arcade.Group,
    difficulty: Difficulty,
  ) {
    this.scene = scene
    this.player = player
    this.asteroids = asteroids
    this.orbs = orbs
    this.difficulty = difficulty
  }

  start(): void {
    this.scheduleAsteroids()
    this.scheduleOrbs()
  }

  stop(): void {
    this.asteroidTimer?.remove(false)
    this.orbTimer?.remove(false)
  }

  update(): void {
    for (const orb of this.orbs.getChildren() as EnergyOrb[]) {
      orb.applyMagnet(this.player)
    }
  }

  private scheduleAsteroids(): void {
    this.asteroidTimer?.remove(false)
    this.asteroidTimer = this.scene.time.addEvent({
      delay: this.difficulty.asteroidSpawnDelay,
      callback: () => {
        if (this.asteroids.countActive(true) < this.difficulty.maxAsteroids) {
          this.spawnAsteroid()
        }
        this.scheduleAsteroids()
      },
      callbackScope: this,
    })
  }

  private scheduleOrbs(): void {
    this.orbTimer?.remove(false)
    this.orbTimer = this.scene.time.addEvent({
      delay: this.difficulty.orbSpawnDelay,
      callback: () => {
        if (this.orbs.countActive(true) < 4) {
          this.spawnOrb()
        }
        this.scheduleOrbs()
      },
      callbackScope: this,
    })
  }

  private spawnAsteroid(): void {
    const { x, y } = randomEdgeSpawn()
    const asteroid = new Asteroid(this.scene, x, y, this.player)
    asteroid.setSpeedMultiplier(this.difficulty.asteroidSpeedMultiplier)
    this.asteroids.add(asteroid)
  }

  private spawnOrb(): void {
    const x = Phaser.Math.Between(60, this.scene.scale.width - 60)
    const y = Phaser.Math.Between(60, this.scene.scale.height - 60)
    this.orbs.add(new EnergyOrb(this.scene, x, y))
  }
}

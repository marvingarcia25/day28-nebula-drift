export class Difficulty {
  private elapsed = 0

  update(deltaMs: number): void {
    this.elapsed += deltaMs
  }

  get elapsedSeconds(): number {
    return this.elapsed / 1000
  }

  get asteroidSpawnDelay(): number {
    return Math.max(350, 1400 - this.elapsedSeconds * 12)
  }

  get orbSpawnDelay(): number {
    return Math.max(1200, 2800 - this.elapsedSeconds * 8)
  }

  get asteroidSpeedMultiplier(): number {
    return 1 + this.elapsedSeconds * 0.025
  }

  get maxAsteroids(): number {
    return Math.min(18, 6 + Math.floor(this.elapsedSeconds / 15))
  }

  reset(): void {
    this.elapsed = 0
  }
}

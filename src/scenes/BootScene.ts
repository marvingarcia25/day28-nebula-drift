import Phaser from 'phaser'
import {
  createAsteroidTexture,
  createCircleTexture,
  createOrbTexture,
  createShipTexture,
  createStarTexture,
} from '../utils/textures'

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Boot' })
  }

  preload(): void {
    createCircleTexture(this, 'particle', 4, 0xffffff)
    createShipTexture(this)
    createAsteroidTexture(this, 'asteroid-sm', 28)
    createAsteroidTexture(this, 'asteroid-md', 40)
    createAsteroidTexture(this, 'asteroid-lg', 56)
    createOrbTexture(this)
    createStarTexture(this)
  }

  create(): void {
    this.scene.start('MainMenu')
  }
}

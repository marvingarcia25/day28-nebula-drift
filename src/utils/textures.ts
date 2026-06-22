import Phaser from 'phaser'

export function createCircleTexture(
  scene: Phaser.Scene,
  key: string,
  radius: number,
  color: number,
): void {
  if (scene.textures.exists(key)) return

  const size = radius * 2
  const graphics = scene.make.graphics({ x: 0, y: 0 }, false)
  graphics.fillStyle(color, 1)
  graphics.fillCircle(radius, radius, radius)
  graphics.generateTexture(key, size, size)
  graphics.destroy()
}

export function createShipTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('ship')) return

  const graphics = scene.make.graphics({ x: 0, y: 0 }, false)
  graphics.fillStyle(0x00e5ff, 1)
  graphics.fillTriangle(16, 2, 4, 30, 28, 30)
  graphics.fillStyle(0x66ffff, 0.6)
  graphics.fillTriangle(16, 8, 10, 26, 22, 26)
  graphics.generateTexture('ship', 32, 32)
  graphics.destroy()
}

export function createAsteroidTexture(
  scene: Phaser.Scene,
  key: string,
  size: number,
): void {
  if (scene.textures.exists(key)) return

  const graphics = scene.make.graphics({ x: 0, y: 0 }, false)
  graphics.fillStyle(0x554433, 1)
  graphics.beginPath()
  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 2
  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2
    const wobble = 0.75 + Math.random() * 0.35
    const x = cx + Math.cos(angle) * r * wobble
    const y = cy + Math.sin(angle) * r * wobble
    if (i === 0) graphics.moveTo(x, y)
    else graphics.lineTo(x, y)
  }
  graphics.closePath()
  graphics.fillPath()
  graphics.fillStyle(0x887766, 0.5)
  graphics.fillCircle(cx - 2, cy - 2, r * 0.25)
  graphics.generateTexture(key, size, size)
  graphics.destroy()
}

export function createOrbTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('orb')) return

  const size = 24
  const graphics = scene.make.graphics({ x: 0, y: 0 }, false)
  graphics.fillStyle(0xffaa00, 0.4)
  graphics.fillCircle(12, 12, 11)
  graphics.fillStyle(0xffee55, 1)
  graphics.fillCircle(12, 12, 6)
  graphics.fillStyle(0xffffff, 0.8)
  graphics.fillCircle(10, 10, 2)
  graphics.generateTexture('orb', size, size)
  graphics.destroy()
}

export function createStarTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists('star')) return

  const size = 256
  const graphics = scene.make.graphics({ x: 0, y: 0 }, false)
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * size
    const y = Math.random() * size
    const radius = Math.random() < 0.85 ? 0.6 + Math.random() * 0.6 : 1.2 + Math.random() * 0.8
    graphics.fillStyle(0xffffff, 0.4 + Math.random() * 0.6)
    graphics.fillCircle(x, y, radius)
  }
  graphics.generateTexture('star', size, size)
  graphics.destroy()
}

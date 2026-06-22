# Nebula Drift

A polished browser arcade game built with **Phaser 3**, **TypeScript**, and **Vite**. Pilot your ship through a drifting asteroid field, dodge hazards, and collect glowing energy orbs.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Controls

| Input | Action |
|-------|--------|
| WASD / Arrow keys | Move ship |
| Mouse / touch click | Move toward pointer |
| Space | Start / retry |
| Esc | Return to menu (game over) |

## Gameplay

- **Survive** as long as you can while asteroids spawn faster over time
- **Collect** energy orbs for +100 points and a brief speed boost
- **Score** from orbs plus passive distance survival points
- **High score** is saved locally in your browser

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 5173 |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build |

## Project structure

```
src/
  main.ts              # Phaser bootstrap
  scenes/              # Boot, menu, game, game over
  entities/            # Player, asteroids, orbs
  systems/             # Spawning, difficulty, juice, scoring
  ui/                  # HUD and parallax background
```

## Tech

- Phaser 3 (Arcade Physics)
- Procedural textures — no external sprite assets required
- Visual juice: parallax stars, particle trails, screen shake, hit-stop

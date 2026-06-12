# Runevale Idle

An old-school browser idle RPG with a stone-and-parchment UI, side-panel inventory, equipment slots, local IndexedDB saves, and one-second combat ticks.

## Run

Install dependencies, then run the React dev server:

```powershell
cmd /c npm install
cmd /c npm run dev
```

Then visit the Vite URL, usually `http://127.0.0.1:5173`.

## Current Features

- IndexedDB save data with localStorage fallback.
- Offline progress capped at 6 hours.
- Time-based combat with weapon, monster, heal, potion, and food cooldowns.
- Equipable weapons, shields, armor, helmet, boots, legs, and ring slots.
- Inventory stacks, loot drops, junk selling, skill XP, levels, deaths, and gold.
- React component UI powered by Vite.
- Original pixel-style SVG item and creature art.

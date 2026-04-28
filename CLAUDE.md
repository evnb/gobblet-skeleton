# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project Overview

A SvelteKit + Skeleton v4 implementation of the Gobblet board game. A reimplementation of `../gobblet-svelte` using a proper design system and Svelte 5 runes.

## Commands

```bash
npm run dev      # start dev server at localhost:5173
npm run build    # production build → build/
npm run preview  # preview the build locally
npm run check    # svelte-check type checking
```

Node 24 LTS (v24.15.0) via fnm.

## Stack

- **SvelteKit 2** with `@sveltejs/adapter-static` (fully prerendered SPA)
- **Svelte 5** — runes mode enforced for all non-library files (`svelte.config.js`)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **Skeleton v4** (`@skeletonlabs/skeleton`) — CSS-only design system, no JS components

## Architecture

Game logic lives in `src/lib/gameStore.svelte.js` as a Svelte 5 runes singleton. Components import the store directly — no prop drilling for game state.

**Files:**
- `gameStore.svelte.js` — all state via `$state`, actions (`newGame`, `selectReserve`, `clickCell`), and a `validTargets` getter
- `Piece.svelte` — radial-gradient circle sized by piece level (1–4)
- `Cell.svelte` — one board square; reads `game.validTargets` for placement highlights
- `Reserve.svelte` — a player's 3 off-board piece stacks; takes only a `player` prop
- `routes/+page.svelte` — top-level layout, status bar, win overlay

## Styling

Skeleton is imported in `src/routes/layout.css`:
```css
@import 'tailwindcss';
@import '@skeletonlabs/skeleton';
@import '../../node_modules/@skeletonlabs/skeleton/src/themes/cerberus.css';
```
The theme import uses a direct `node_modules` path because Tailwind v4's CSS importer doesn't resolve wildcard package exports.

Theme and dark mode are set on `<html>` in `src/app.html`:
```html
<html lang="en" data-theme="cerberus" class="dark">
```

Use Skeleton's surface color tokens in CSS: `rgb(var(--color-surface-800) / 1)` etc. Tailwind utility classes (`btn`, `preset-filled-primary-500`, `preset-tonal-surface`) are available from Skeleton.

## Game Rules

4×4 board, two players (Red / Blue). Each player has 3 stacks of 4 nested pieces (sizes 1–4). A piece can be placed on any empty cell or on a smaller piece (gobbling). Moving a board piece is allowed. Four in a row (row, column, diagonal) wins.

## Conventions

- Svelte 5 runes only — no `$:`, no `export let`, no `on:event`. Use `$props()`, `$derived()`, `$state()`, `onclick=`.
- All game state mutations go through store actions — never mutate state directly in components.
- Components read game state from the imported `game` singleton, not from props.
- No comments unless logic is non-obvious.
- Pieces use CSS radial-gradient circles — no SVG or canvas.

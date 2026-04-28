<script>
  import { game, PLAYER_NAMES, PLAYER_COLORS } from '$lib/gameStore.svelte.js';
  import Cell from '$lib/Cell.svelte';
  import Reserve from '$lib/Reserve.svelte';

  let statusText = $derived(
    game.selected
      ? `${PLAYER_NAMES[game.current]}: pick a square`
      : `${PLAYER_NAMES[game.current]}'s turn`
  );
  let statusColor = $derived(PLAYER_COLORS[game.current]);
</script>

<svelte:head><title>Gobblet</title></svelte:head>

<main>
  <header>
    <h1>Gobblet</h1>
    {#if !game.gameOver}
      <p class="status" style="color:{statusColor}">{statusText}</p>
    {/if}
  </header>

  <div class="game-area">
    <Reserve player={0} />

    <div class="board-wrap">
      <div class="board">
        {#each game.board as _, i}
          <Cell index={i} />
        {/each}
      </div>
    </div>

    <Reserve player={1} />
  </div>

  <footer>
    <button class="btn preset-tonal-surface" onclick={() => game.newGame()}>New Game</button>
    <p class="hint">Select a piece, then click a square. Larger pieces gobble smaller ones. 4 in a row wins.</p>
  </footer>
</main>

{#if game.gameOver}
  <div class="overlay" role="dialog" aria-modal="true">
    <div class="winner-card card">
      <p class="winner-name" style="color:{PLAYER_COLORS[game.winner]}">{PLAYER_NAMES[game.winner]}</p>
      <p class="winner-label">wins!</p>
      <button class="btn preset-filled-primary-500" onclick={() => game.newGame()}>Play Again</button>
    </div>
  </div>
{/if}

<style>
  :global(:root) { --cell: 88px; }

  :global(body) {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  main {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    width: 100%;
    max-width: 700px;
  }

  header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }

  h1 {
    font-size: 2rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: rgb(var(--color-surface-200) / 1);
  }

  .status {
    font-size: 1rem;
    font-weight: 500;
    min-height: 1.4em;
  }

  .game-area {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .board-wrap {
    padding: 10px;
    background-color: rgb(var(--color-surface-900) / 1);
    border: 1px solid rgb(var(--color-surface-700) / 0.5);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  }

  .board {
    display: grid;
    grid-template-columns: repeat(4, var(--cell));
    grid-template-rows: repeat(4, var(--cell));
    gap: 6px;
  }

  footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .hint {
    font-size: 0.72rem;
    color: rgb(var(--color-surface-500) / 1);
    text-align: center;
    max-width: 420px;
    line-height: 1.5;
  }

  .overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.75);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 50;
  }

  .winner-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 2.5rem 3.5rem;
    background-color: rgb(var(--color-surface-800) / 1);
    border: 1px solid rgb(var(--color-surface-600) / 0.5);
    border-radius: 20px;
    box-shadow: 0 24px 64px rgba(0,0,0,0.6);
  }

  .winner-name {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1;
  }

  .winner-label {
    font-size: 1.1rem;
    color: rgb(var(--color-surface-300) / 1);
    margin-top: -8px;
    margin-bottom: 8px;
  }

  @media (max-width: 640px) {
    :global(:root) { --cell: clamp(58px, calc((100vw - 60px) / 4), 88px); }
    :global(body) { align-items: flex-start; justify-content: flex-start; }
    main { gap: 14px; padding-top: 8px; }
    h1 { font-size: 1.5rem; }
    .game-area { flex-direction: column; gap: 12px; }
  }
</style>

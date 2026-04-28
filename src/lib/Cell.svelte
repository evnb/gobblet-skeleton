<script>
  import Piece from './Piece.svelte';
  import { game } from './gameStore.svelte.js';

  let { index } = $props();

  let stack = $derived(game.board[index]);
  let top = $derived(stack.length ? stack[stack.length - 1] : null);
  let isSelected = $derived(game.selected?.type === 'board' && game.selected.boardCell === index);
  let isHighlight = $derived(game.validTargets.has(index));
  let isWin = $derived(game.winLine?.includes(index));
</script>

<button
  class="cell"
  class:highlight={isHighlight}
  class:win-cell={isWin}
  onclick={() => game.clickCell(index)}
>
  {#if top}
    <Piece player={top.player} size={top.size} selected={isSelected} />
    {#if stack.length > 1}
      <span class="badge">+{stack.length - 1}</span>
    {/if}
  {/if}
</button>

<style>
  .cell {
    width: var(--cell); height: var(--cell);
    background-color: rgb(var(--color-surface-800) / 1);
    border: 1px solid rgb(var(--color-surface-700) / 0.4);
    border-radius: 10px;
    position: relative;
    display: flex; align-items: center; justify-content: center;
    transition: background-color 0.12s, box-shadow 0.12s;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .cell:hover { background-color: rgb(var(--color-surface-700) / 1); }
  .cell.highlight {
    background-color: rgb(var(--color-primary-900) / 1);
    outline: 2px solid rgb(var(--color-primary-400) / 0.6);
    outline-offset: -2px;
  }
  .cell.win-cell { box-shadow: inset 0 0 24px rgba(255,215,0,0.4); }
  .badge {
    position: absolute;
    bottom: 4px; right: 5px;
    font-size: 9px;
    color: rgb(var(--color-surface-400) / 1);
    pointer-events: none;
    opacity: 0.7;
  }
</style>

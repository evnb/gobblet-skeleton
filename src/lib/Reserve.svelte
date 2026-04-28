<script>
  import Piece from './Piece.svelte';
  import { game, PLAYER_NAMES, PLAYER_COLORS } from './gameStore.svelte.js';

  let { player } = $props();

  let stacks = $derived(game.reserve[player]);
  let inactive = $derived(player !== game.current);
  let color = $derived(PLAYER_COLORS[player]);
  let name = $derived(PLAYER_NAMES[player]);
</script>

<div class="reserve" class:inactive>
  <div class="label" style="color:{color}">{name}</div>
  <div class="stacks">
    {#each stacks as stack, si}
      {@const empty = stack.length === 0}
      {@const isSel = game.selected?.type === 'reserve' && game.selected.player === player && game.selected.stackIdx === si}
      <button
        class="rstack"
        class:empty
        class:sel={isSel}
        disabled={empty}
        onclick={() => game.selectReserve(player, si)}
      >
        {#each stack as sz}
          <Piece {player} size={sz} />
        {/each}
      </button>
    {/each}
  </div>
</div>

<style>
  .reserve {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    transition: opacity 0.2s;
  }
  .reserve.inactive { opacity: 0.4; pointer-events: none; }

  .label {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .stacks {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .rstack {
    width: var(--cell); height: var(--cell);
    background-color: rgb(var(--color-surface-800) / 1);
    border: 1px solid rgb(var(--color-surface-700) / 0.4);
    border-radius: 10px;
    position: relative;
    display: flex; align-items: center; justify-content: center;
    transition: background-color 0.12s;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .rstack:hover:not(.empty) { background-color: rgb(var(--color-surface-700) / 1); }
  .rstack.sel { outline: 3px solid gold; outline-offset: -3px; }
  .rstack.empty { opacity: 0.2; cursor: default; }

  @media (max-width: 640px) {
    .stacks { flex-direction: row; gap: 6px; }
  }
</style>

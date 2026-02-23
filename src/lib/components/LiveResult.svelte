<script lang="ts">
  import type { DurationPart } from '../lib/calculate-duration';
  import { fade, scale } from 'svelte/transition';
  
  export let parts: DurationPart[] = [];
  export let onCopy: () => Promise<void>;
  let copySuccess = false;

  async function handleCopy() {
    await onCopy();
    copySuccess = true;
    setTimeout(() => (copySuccess = false), 2200);
  }
</script>

<div class="live-result-container glass-card overflow-hidden">
  <div class="p-5 text-center result-bg">
    <div class="small text-uppercase text-white opacity-75 fw-bold tracking-wider mb-4">Live Tracking</div>

    {#if parts.length === 0}
      <div class="text-white opacity-50 fs-4 py-3">Enter your details to begin...</div>
    {:else if parts[0].unit === 'error'}
      <div class="alert bg-danger bg-opacity-25 text-white border-0 py-3" in:scale>
        <i class="bi bi-exclamation-triangle me-2"></i> {parts[0].label}
      </div>
    {:else}
      <div class="d-flex flex-wrap justify-content-center gap-4 mb-5">
        {#each parts as part}
          <div class="result-box" in:scale={{ duration: 400 }}>
            <span class="value display-4 fw-bold d-block text-white">{part.value}</span>
            <span class="label text-uppercase text-white opacity-75">{part.value === 1 ? part.label.slice(0, -1) : part.label}</span>
          </div>
        {/each}
      </div>

      <button class="btn btn-copy" on:click={handleCopy} disabled={copySuccess}>
        {#if copySuccess}
          <i class="bi bi-check-circle-fill me-2"></i> Copied!
        {:else}
          <i class="bi bi-clipboard2-plus me-2"></i> Copy Results
        {/if}
      </button>
    {/if}
  </div>
</div>

<style>
  .live-result-container { border: none; position: relative; z-index: 1; }
  .result-bg { background: linear-gradient(145deg, var(--color-accent), #2d4a21); }
  .result-box { min-width: 90px; }
  .value { line-height: 1; text-shadow: 0 4px 12px rgba(0,0,0,0.15); }
  .label { font-size: 0.7rem; font-weight: 800; letter-spacing: 1px; }
  
  .btn-copy {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: white;
    padding: 10px 30px;
    border-radius: 50px;
    font-weight: 600;
    transition: 0.3s;
  }
  .btn-copy:hover:not(:disabled) { background: white; color: var(--color-accent); transform: translateY(-2px); }
</style>
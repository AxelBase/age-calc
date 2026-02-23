<script lang="ts">
  export let selectedUnits: string[] = ['years', 'months', 'days'];
  $: selectedSet = new Set(selectedUnits);

  const allUnits = [
    { key: 'years', label: 'Years' },
    { key: 'months', label: 'Months' },
    { key: 'weeks', label: 'Weeks' },
    { key: 'days', label: 'Days' },
    { key: 'hours', label: 'Hours' },
    { key: 'minutes', label: 'Minutes' },
    { key: 'seconds', label: 'Seconds' }
  ];

  function toggle(unit: string) {
    if (selectedSet.has(unit)) {
      selectedUnits = selectedUnits.filter(u => u !== unit);
    } else {
      selectedUnits = [...selectedUnits, unit];
    }
  }
</script>

<div class="unit-grid">
  {#each allUnits as u}
    <button 
      class="unit-btn" 
      class:active={selectedSet.has(u.key)}
      on:click={() => toggle(u.key)}
    >
      <i class="bi {selectedSet.has(u.key) ? 'bi-check-circle-fill' : 'bi-circle'} me-2"></i>
      {u.label}
    </button>
  {/each}
</div>

<style>
  .unit-grid { display: flex; flex-wrap: wrap; gap: 10px; }
  .unit-btn {
    padding: 8px 18px; border-radius: 50px; border: 1px solid var(--glass-border);
    background: var(--glass-bg); color: var(--color-text-main); font-weight: 600;
    font-size: 0.9rem; transition: 0.3s; display: flex; align-items: center;
  }
  .unit-btn:hover { border-color: var(--color-accent); color: var(--color-accent); transform: translateY(-2px); }
  .unit-btn.active { background: var(--color-accent); color: white; border-color: var(--color-accent); box-shadow: 0 4px 12px rgba(61, 100, 45, 0.2); }
</style>
<script lang="ts">
  export let hours: number = 0;
  export let minutes: number = 0;
  export let seconds: number = 0;

  const clamp = (v: number, min: number, max: number) => isNaN(v) ? min : Math.min(Math.max(v, min), max);
  const fmt = (v: number) => String(v).padStart(2, '0');

  function randomize() {
    hours = Math.floor(Math.random() * 24);
    minutes = Math.floor(Math.random() * 60);
    seconds = Math.floor(Math.random() * 60);
  }
</script>

<div class="time-input-container">
  <div class="d-flex align-items-center justify-content-center gap-3">
    {#each [{label: 'Hrs', val: hours, max: 23, cb: (v)=>hours=v}, {label: 'Min', val: minutes, max: 59, cb: (v)=>minutes=v}, {label: 'Sec', val: seconds, max: 59, cb: (v)=>seconds=v}] as field, i}
      <div class="time-box">
        <!-- svelte-ignore a11y_label_has_associated_control -->
        <label>{field.label}</label>
        <input type="number" value={fmt(field.val)} on:input={(e) => field.cb(clamp(parseInt(e.currentTarget.value), 0, field.max))} />
      </div>
      {#if i < 2}<span class="sep">:</span>{/if}
    {/each}
    
    <button class="btn-dice" on:click={randomize} aria-label="Randomize">
      <i class="bi bi-dice-5"></i>
    </button>
  </div>
</div>

<style>
  .time-box { display: flex; flex-direction: column; align-items: center; }
  .time-box label { font-size: 0.7rem; font-weight: 700; color: var(--color-text-muted); text-transform: uppercase; margin-bottom: 4px; }
  input {
    width: 60px; height: 50px; text-align: center; font-size: 1.4rem; font-weight: 700;
    background: var(--input-bg); border: 1px solid var(--glass-border); border-radius: 12px;
    color: var(--color-text-main); outline: none; transition: 0.2s;
  }
  input:focus { border-color: var(--color-accent); box-shadow: 0 0 0 3px rgba(61, 100, 45, 0.1); }
  .sep { font-size: 1.5rem; font-weight: 700; color: var(--color-accent); align-self: flex-end; padding-bottom: 5px; }
  .btn-dice {
    border: none; background: var(--glass-bg); width: 45px; height: 45px;
    border-radius: 12px; color: var(--color-accent); align-self: flex-end;
    transition: 0.3s; font-size: 1.2rem;
  }
  .btn-dice:hover { background: var(--color-accent); color: white; transform: rotate(15deg); }
</style>
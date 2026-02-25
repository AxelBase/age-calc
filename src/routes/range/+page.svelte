<script lang="ts">
  import { onMount } from 'svelte';
  import { base } from '$app/paths';
  import { fade, fly, slide } from 'svelte/transition';
  import CustomDatePicker from '../../lib/components/CustomDatePicker.svelte';
  import TimeInput from '../../lib/components/TimeInput.svelte';
  import UnitSelector from '../../lib/components/UnitSelector.svelte';
  import LiveResult from '../../lib/components/LiveResult.svelte';
  import { calculateDuration } from '../../lib/calculate-duration.ts';
  import type { DurationPart } from '../../lib/calculate-duration.ts';

  let startDate: Date = new Date(2020, 0, 1);
  let endDate: Date = new Date();
  let includeTime = false;
  let startHours = 0, startMinutes = 0, startSeconds = 0;
  let endHours = 0, endMinutes = 0, endSeconds = 0;
  let selectedUnits: string[] = ['years', 'months', 'days'];
  let resultParts: DurationPart[] = [];
  let updateInterval: any = null;

  function getStart(): Date {
    const d = new Date(startDate);
    if (includeTime) d.setHours(startHours, startMinutes, startSeconds, 0);
    else d.setHours(0, 0, 0, 0);
    return d;
  }

  function getEnd(): Date {
    const d = new Date(endDate);
    if (includeTime) d.setHours(endHours, endMinutes, endSeconds, 0);
    else d.setHours(0, 0, 0, 0);
    return d;
  }

  function updateResult() {
    const start = getStart();
    const end = getEnd();
    if (end < start) {
      resultParts = [{ unit: 'error', value: 0, label: 'End date is before start date' }];
      return;
    }
    resultParts = calculateDuration(start, end, selectedUnits);
  }

  async function copyToClipboard() {
    const text = resultParts.map(p => `${p.value} ${p.label}`).join(', ');
    if (text) await navigator.clipboard.writeText(text);
  }

  onMount(() => {
    updateResult();
    updateInterval = setInterval(updateResult, 1000);
    return () => updateInterval && clearInterval(updateInterval);
  });

  $: startDate, endDate, includeTime, startHours, startMinutes, startSeconds, endHours, endMinutes, endSeconds, selectedUnits, updateResult();
</script>

<svelte:head>
  <title>Custom Range – AxelBase</title>
</svelte:head>

<div class="container py-5 mt-5">
  <div class="row justify-content-center pt-4">
    <div class="col-lg-10">

      <div class="text-center mb-5" in:fade={{ duration: 800 }}>
        <h1 class="display-4 fw-bold text-gradient">Custom Date Range</h1>
        <p class="lead text-muted">Calculate precision duration between any two milestones.</p>
      </div>

      <div class="row g-4 mb-4" in:fly={{ y: 30, duration: 800, delay: 200 }}>

        <!-- START -->
        <div class="col-md-6">
          <div class="glass-card h-100 p-4 border-0 input-section">
            <h5 class="fw-bold mb-3 d-flex align-items-center gap-2">
              <i class="bi bi-calendar-check text-primary"></i> Start Point
            </h5>

            <div class="date-picker-wrapper">
              <CustomDatePicker bind:selectedDate={startDate} />
            </div>
            
            <div class="form-check form-switch mt-4">
              <input class="form-check-input" type="checkbox" id="includeTimeStart" bind:checked={includeTime}>
              <label class="form-check-label small fw-medium" for="includeTimeStart">
                Include exact time
              </label>
            </div>

            {#if includeTime}
              <div class="mt-3 pt-3 border-top" transition:slide>
                <TimeInput bind:hours={startHours} bind:minutes={startMinutes} bind:seconds={startSeconds} />
              </div>
            {/if}
          </div>
        </div>

        <!-- END -->
        <div class="col-md-6">
          <div class="glass-card h-100 p-4 border-0 input-section">
            <h5 class="fw-bold mb-3 d-flex align-items-center gap-2">
              <i class="bi bi-calendar-x text-primary"></i> End Point
            </h5>

            <div class="date-picker-wrapper">
              <CustomDatePicker bind:selectedDate={endDate} />
            </div>
            
            {#if includeTime}
              <div class="mt-3 pt-3 border-top" transition:slide>
                <TimeInput bind:hours={endHours} bind:minutes={endMinutes} bind:seconds={endSeconds} />
              </div>
            {/if}
          </div>
        </div>
      </div>

      <!-- UNITS -->
      <div class="glass-card p-4 mb-5 border-0 result-wrapper"
           in:fly={{ y: 30, duration: 800, delay: 400 }}>
        <h6 class="fw-bold mb-3">Measurement Units</h6>
        <UnitSelector bind:selectedUnits={selectedUnits} />
      </div>

      <div in:fade={{ delay: 600 }}>
        <LiveResult parts={resultParts} onCopy={copyToClipboard} />
      </div>

      <div class="text-center mt-5">
        <a href="{base}/" class="btn-back">
          <i class="bi bi-arrow-left me-2"></i> Back to Age Calculator
        </a>
      </div>

    </div>
  </div>
</div>

<style>
  .text-gradient {
    background: linear-gradient(135deg, var(--color-accent), #6a994e);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .btn-back {
    text-decoration: none;
    font-weight: 600;
    color: var(--color-text-muted);
    transition: all 0.3s;
    padding: 10px 20px;
    border-radius: 50px;
  }

  .btn-back:hover {
    color: var(--color-accent);
    background: var(--glass-bg);
    transform: translateX(-5px);
  }

  /* ========================= */
  /* FIX: Date Picker Stacking */
  /* ========================= */

  .input-section {
    position: relative;
    z-index: 200;
    overflow: visible;
  }

  .result-wrapper {
    position: relative;
    z-index: 50;
  }

  .date-picker-wrapper {
    position: relative;
    z-index: 1000;
  }

  /* Works for most custom pickers */
  :global(.date-picker-dropdown),
  :global(.flatpickr-calendar),
  :global(.datepicker),
  :global(.calendar-dropdown) {
    position: absolute;
    z-index: 9999 !important;
  }

  /* Prevent clipping from glass hover transforms */
  :global(.glass-card) {
    overflow: visible;
  }
</style>
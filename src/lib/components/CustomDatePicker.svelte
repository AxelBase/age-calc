<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { fade, scale, slide } from 'svelte/transition';

  export let selectedDate: Date | null = new Date();
  
  let today = new Date();
  let currentMonth = selectedDate ? selectedDate.getMonth() : today.getMonth();
  let currentYear = selectedDate ? selectedDate.getFullYear() : today.getFullYear();
  
  let showPicker = false;
  let showYearList = false;
  let showMonthList = false;
  let textInput = selectedDate ? formatDate(selectedDate) : '';
  let wrapper: HTMLDivElement;
  let yearContainer: HTMLDivElement;

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const years = Array.from({ length: 201 }, (_, i) => 1900 + i);

  function formatDate(d: Date): string {
    return d.toISOString().split('T')[0];
  }

  function handleInput(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    textInput = val;
    // Basic YYYY-MM-DD check
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
      const parsed = new Date(val);
      if (!isNaN(parsed.getTime())) {
        selectedDate = parsed;
        currentMonth = parsed.getMonth();
        currentYear = parsed.getFullYear();
      }
    }
  }

  function isSameDate(a: Date, b: Date) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function daysInMonth(year: number, month: number) {
    return new Date(year, month + 1, 0).getDate();
  }

  $: calendarDays = generateCalendarDays(currentYear, currentMonth);

  function generateCalendarDays(year: number, month: number) {
    const first = new Date(year, month, 1);
    const startDay = first.getDay();
    const totalDays = daysInMonth(year, month);
    const prevMonthDays = daysInMonth(year, month - 1);
    const days = [];
    
    for (let i = startDay; i > 0; i--) {
      days.push({ day: prevMonthDays - i + 1, isCurrent: false, date: new Date(year, month - 1, prevMonthDays - i + 1) });
    }
    for (let d = 1; d <= totalDays; d++) {
      days.push({ day: d, isCurrent: true, date: new Date(year, month, d) });
    }
    while (days.length < 42) {
      const nextDay = days.length - totalDays - startDay + 1;
      days.push({ day: nextDay, isCurrent: false, date: new Date(year, month + 1, nextDay) });
    }
    return days;
  }

  function selectDay(date: Date) {
    selectedDate = new Date(date);
    textInput = formatDate(selectedDate);
    showPicker = false;
  }

  async function toggleYearList() {
    showMonthList = false;
    showYearList = !showYearList;
    if (showYearList) {
      await tick();
      const index = years.indexOf(currentYear);
      if (yearContainer) yearContainer.scrollTop = (index * 35) - 70;
    }
  }

  function toggleMonthList() {
    showYearList = false;
    showMonthList = !showMonthList;
  }

  function handleClickOutside(e: MouseEvent) {
    if (wrapper && !wrapper.contains(e.target as Node)) {
      showPicker = false;
      showYearList = false;
      showMonthList = false;
    }
  }

  onMount(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  });

  $: if (selectedDate) textInput = formatDate(selectedDate);
</script>

<div class="datepicker-container" class:is-active={showPicker} bind:this={wrapper}>
  <div class="input-glass-group">
    <input 
      type="text" 
      bind:value={textInput} 
      on:input={handleInput} 
      placeholder="YYYY-MM-DD" 
    />
    <button type="button" aria-label="button" class="calendar-trigger" on:click={() => showPicker = !showPicker}>
      <i class="bi {showPicker ? 'bi-calendar-check-fill' : 'bi-calendar3'}"></i>
    </button>
  </div>

  {#if showPicker}
    <div class="calendar-dropdown glass" in:scale={{ duration: 150, start: 0.98 }} out:fade={{ duration: 100 }}>
      <div class="calendar-header">
        <button type="button" aria-label="button" class="nav-btn" on:click={() => { if(currentMonth === 0) { currentYear--; currentMonth=11; } else { currentMonth--; } }}>
          <i class="bi bi-chevron-left"></i>
        </button>
        
        <div class="selectors">
          <div class="selector-wrapper">
            <button type="button" class="label-btn" on:click={toggleMonthList}>
              {monthNames[currentMonth]} <i class="bi bi-caret-down-fill small"></i>
            </button>
            {#if showMonthList}
              <div class="custom-menu glass" transition:slide={{duration: 150}}>
                {#each monthNames as m, i}
                  <button type="button" class:active={i === currentMonth} on:click={() => { currentMonth = i; showMonthList = false; }}>
                    {m}
                  </button>
                {/each}
              </div>
            {/if}
          </div>

          <div class="selector-wrapper">
            <button type="button" class="label-btn" on:click={toggleYearList}>
              {currentYear} <i class="bi bi-caret-down-fill small"></i>
            </button>
            {#if showYearList}
              <div class="custom-menu glass years-scroll" bind:this={yearContainer} transition:slide={{duration: 150}}>
                {#each years as y}
                  <button type="button" class:active={y === currentYear} on:click={() => { currentYear = y; showYearList = false; }}>
                    {y}
                  </button>
                {/each}
              </div>
            {/if}
          </div>
        </div>

        <button type="button" aria-label="button" class="nav-btn" on:click={() => { if(currentMonth === 11) { currentYear++; currentMonth=0; } else { currentMonth++; } }}>
          <i class="bi bi-chevron-right"></i>
        </button>
      </div>

      <div class="day-labels">
        {#each dayNames as d}<span>{d}</span>{/each}
      </div>

      <div class="days-grid">
        {#each calendarDays as cell}
          <button 
            type="button"
            class="day-cell" 
            class:muted={!cell.isCurrent}
            class:selected={selectedDate && isSameDate(selectedDate, cell.date)}
            class:today={isSameDate(today, cell.date)}
            on:click={() => selectDay(cell.date)}
          >
            {cell.day}
          </button>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .datepicker-container { position: relative; width: 100%; z-index: 10; }
  /* When open, force this container to be on the very top layer */
  .datepicker-container.is-active { z-index: 2000; }
  
  .input-glass-group {
    display: flex; align-items: center; background: var(--input-bg);
    border: 1px solid var(--glass-border); border-radius: 12px;
    padding: 5px 16px; transition: all 0.3s;
  }
  .input-glass-group:focus-within { border-color: var(--color-accent); box-shadow: 0 0 0 3px rgba(61, 100, 45, 0.1); }
  
  input { border: none; background: transparent; color: var(--color-text-main); font-weight: 500; width: 100%; outline: none; padding: 10px 0; font-size: 1rem; }
  
  .calendar-trigger { 
    border: none; background: transparent; color: var(--color-accent); 
    font-size: 1.2rem; cursor: pointer; padding-left: 10px;
  }

  .calendar-dropdown {
    position: absolute; top: calc(100% + 10px); left: 0; width: 320px;
    padding: 16px; border-radius: 18px; z-index: 9999;
    background: var(--glass-bg); backdrop-filter: blur(25px);
    box-shadow: 0 20px 50px rgba(0,0,0,0.3); border: 1px solid var(--glass-border);
  }

  .calendar-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; gap: 5px; }
  .nav-btn { border: none; background: rgba(0,0,0,0.05); width: 32px; height: 32px; border-radius: 50%; color: var(--color-accent); display: flex; align-items: center; justify-content: center; }

  .selectors { display: flex; gap: 5px; flex-grow: 1; justify-content: center; }
  .selector-wrapper { position: relative; }
  .label-btn { border: none; background: rgba(61, 100, 45, 0.08); color: var(--color-text-main); font-weight: 700; font-size: 0.85rem; padding: 6px 10px; border-radius: 8px; }

  .custom-menu {
    position: absolute; top: 100%; left: 50%; transform: translateX(-50%);
    width: 140px; max-height: 220px; overflow-y: auto; border-radius: 12px;
    z-index: 10001; padding: 5px; margin-top: 8px;
    background: var(--glass-bg); box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    border: 1px solid var(--glass-border);
  }
  
  .custom-menu button { width: 100%; border: none; background: transparent; padding: 8px; font-size: 0.85rem; border-radius: 8px; text-align: center; color: var(--color-text-main); }
  .custom-menu button:hover { background: var(--color-accent); color: white; }
  .custom-menu button.active { background: var(--color-accent); color: white; }

  .day-labels { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-size: 0.7rem; font-weight: 800; color: var(--color-text-muted); margin-bottom: 10px; }
  .days-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
  .day-cell { border: none; background: transparent; height: 40px; border-radius: 10px; font-size: 0.85rem; color: var(--color-text-main); cursor: pointer; }
  .day-cell:hover { background: rgba(61, 100, 45, 0.1); color: var(--color-accent); }
  .day-cell.muted { opacity: 0.2; }
  .day-cell.selected { background: var(--color-accent) !important; color: white; font-weight: bold; }
  .day-cell.today { border: 2px solid var(--color-accent); color: var(--color-accent); font-weight: bold; }

  .years-scroll::-webkit-scrollbar { width: 4px; }
  .years-scroll::-webkit-scrollbar-thumb { background: var(--color-accent); border-radius: 10px; }
</style>
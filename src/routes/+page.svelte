<script lang="ts">
  import { base } from '$app/paths';
  import { onMount } from 'svelte';
  import { fade, fly, slide } from 'svelte/transition';
  import CustomDatePicker from '../lib/components/CustomDatePicker.svelte';
  import TimeInput from '../lib/components/TimeInput.svelte';
  import UnitSelector from '../lib/components/UnitSelector.svelte';
  import { calculateDuration } from '../lib/calculate-duration.ts';

  let birthDate: Date = new Date(1995, 4, 15);
  let includeTime = false;
  let birthHours = 0, birthMinutes = 0, birthSeconds = 0;
  let selectedUnits = ['years', 'months', 'days'];
  let resultParts: any[] = [];
  let updateInterval: any;
  let copySuccess = false;

  function updateResult() {
    const now = new Date();
    const birth = new Date(birthDate);
    if (includeTime) birth.setHours(birthHours, birthMinutes, birthSeconds);
    else birth.setHours(0,0,0,0);
    
    if (birth > now) {
      resultParts = [{ unit: 'error', value: 0, label: 'Date of birth is in the future' }];
    } else {
      resultParts = calculateDuration(birth, now, selectedUnits);
    }
  }

  async function copyToClipboard() {
    const text = resultParts.map(p => `${p.value} ${p.label}`).join(', ');
    await navigator.clipboard.writeText(text);
    copySuccess = true;
    setTimeout(() => (copySuccess = false), 2000);
  }

  onMount(() => {
    updateResult();
    updateInterval = setInterval(updateResult, 1000);
    return () => clearInterval(updateInterval);
  });

  $: birthDate, includeTime, birthHours, birthMinutes, birthSeconds, selectedUnits, updateResult();
</script>

<svelte:head>
  <title>AgeCalc – Precise Age Calculator | Live & Private</title>
  <meta name="description" content="Calculate your exact age or any time duration with millisecond precision — fully client-side, no data collection, no tracking. Supports years down to seconds with live updates." />
  <meta name="keywords" content="age calculator, precise age, time duration calculator, client-side calculator, privacy-first tool, live age counter" />
  
  <!-- Open Graph / Social Sharing -->
  <meta property="og:title" content="AgeCalc – Precise Age Calculator | Live & Private" />
  <meta property="og:description" content="Instant, accurate age and duration calculations entirely in your browser. Customize units, include birth time, use custom ranges — zero data leaves your device." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" />
  <meta property="og:site_name" content="AgeCalc" />

  <!-- Twitter / X Cards -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="AgeCalc – Precise Age Calculator | Live & Private" />
  <meta name="twitter:description" content="Calculate your age or any time span with extreme precision — all locally, no servers, no tracking." />
  <meta name="twitter:image" content="{base}/AxelLab-Logo1.jpg" />

  <!-- Canonical & robots -->
  <link rel="canonical" href="{base}/" />
  <meta name="robots" content="index, follow" />
</svelte:head>

<main class="container py-5 mt-5">
  <div class="row justify-content-center">
    <div class="col-xl-9 col-lg-11">
      
      <div class="text-center mb-5" in:fade>
        <h1 class="display-3 fw-bold mb-2 text-gradient">Live Age Tracker</h1>
        <p class="lead text-muted">A glassmorphic window into your timeline.</p>
      </div>

      <div class="row g-4 mb-4">
        <div class="col-lg-12" style="z-index: 100;" in:fly={{ y: 20, delay: 200 }}>
          <div class="glass-card p-4 p-md-5" style="overflow: visible;">
            <div class="row g-4 align-items-end align-items-lg-center">
              <div class="col-12 col-lg-5">
                <!-- svelte-ignore a11y_label_has_associated_control -->
                <label class="small fw-bold text-uppercase text-muted mb-2 d-block">Date of Birth</label>
                <CustomDatePicker bind:selectedDate={birthDate} />
              </div>
              <div class="col-12 col-lg-7">
                <!-- svelte-ignore a11y_label_has_associated_control -->
                <label class="small fw-bold text-uppercase text-muted mb-2 d-block">Precision Units</label>
                <UnitSelector bind:selectedUnits={selectedUnits} />
              </div>
            </div>

            <div class="mt-4 pt-4 border-top">
              <div class="form-check form-switch mb-3">
                <input class="form-check-input" type="checkbox" id="timeSwitch" bind:checked={includeTime}>
                <label class="form-check-label fw-bold text-muted small text-uppercase" for="timeSwitch">Include exact birth time</label>
              </div>
              
              {#if includeTime}
                <div class="mt-4" transition:slide>
                  <TimeInput bind:hours={birthHours} bind:minutes={birthMinutes} bind:seconds={birthSeconds} />
                </div>
              {/if}
            </div>
          </div>
        </div>

        <div class="col-lg-12" style="z-index: 1;" in:fly={{ y: 20, delay: 400 }}>
          <div class="glass-card p-5 text-center result-bg-gradient">
            <div class="text-white opacity-75 text-uppercase small fw-bold tracking-widest mb-4">Duration Since Arrival</div>
            <div class="d-flex flex-wrap justify-content-center gap-4 text-white">
              {#each resultParts as part}
                <div class="result-item">
                  <div class="display-4 fw-bold">{part.unit === 'error' ? '!' : part.value}</div>
                  <div class="opacity-75 text-lowercase fw-medium">{part.label}</div>
                </div>
              {/each}
            </div>
            <button class="btn btn-light-glass mt-5 px-5 py-3" on:click={copyToClipboard}>
              {copySuccess ? '✅ Copied Results' : '📋 Copy Progress'}
            </button>
          </div>
        </div>
      </div>

            <section class="py-5" in:fade={{ delay: 200 }}>
        <div class="glass-card p-4 p-md-5 text-center segway-card">
          <h3 class="fw-bold mb-3 text-accent">Need More Than Age?</h3>
          <p class="lead text-muted mb-4">
            Calculate the exact duration between <strong>any two dates</strong> — perfect for
            anniversaries, project timelines, contracts, or historical milestones.
          </p>

          <a href="{base}/range" class="btn btn-primary px-5 py-3">
            Open Custom Date Range Calculator →
          </a>
        </div>
      </section>

      <section id="about" class="py-5">
        <div class="text-center mb-5">
          <h2 class="display-5 fw-bold mb-3" style="color: var(--color-accent)">About AgeCalc</h2>
          <div class="accent-line mx-auto"></div>
        </div>

        <div class="row g-4 mb-5">
          <div class="col-md-6 col-lg-4">
            <div class="glass-card p-4 h-100 border-0 shadow-sm">
              <div class="feature-icon mb-3"><i class="bi bi-shield-lock-fill"></i></div>
              <h5 class="fw-bold">Privacy First</h5>
              <p class="small text-muted mb-0">Everything runs entirely in your browser. No accounts, no data collection, and no server communication — ever.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="glass-card p-4 h-100 border-0 shadow-sm">
              <div class="feature-icon mb-3"><i class="bi bi-cpu-fill"></i></div>
              <h5 class="fw-bold">Local Math</h5>
              <p class="small text-muted mb-0">We use JavaScript’s native Date objects and calendar-aware logic locally. Your birth data never leaves your device.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-4 mx-md-auto">
            <div class="glass-card p-4 h-100 border-0 shadow-sm">
              <div class="feature-icon mb-3"><i class="bi bi-calendar-check-fill"></i></div>
              <h5 class="fw-bold">Calendar Precise</h5>
              <p class="small text-muted mb-0">Handles leap years, Feb 29th, and varying month lengths correctly to match official document counting.</p>
            </div>
          </div>
        </div>

        <div class="glass-card p-4 p-md-5">
          <div class="row align-items-center">
            <div class="col-lg-7">
              <p class="lead text-muted">AgeCalc is a minimalist, high-precision web utility designed for those who value accuracy and privacy.</p>
              <p>The default display shows <strong>completed years, months, and days</strong>. You can switch to total-only views or mix any combination of the seven available units: years down to seconds. When you include birth time, the tool refreshes every second — you can literally watch your age increase in real time.</p>
              <p>A separate <strong>custom date range mode</strong> allows you to calculate duration between any two dates — perfect for anniversaries, project timelines, or historical events.</p>
            </div>
            <div class="col-lg-5 mt-4 mt-lg-0 text-center">
              <div class="p-4 rounded-4 bg-accent-light">
                <p class="mb-2 fw-bold text-accent">Stateless by Design</p>
                <p class="small text-muted mb-0">Settings reset on reload to maximize privacy. Once loaded, AgeCalc works 100% offline.</p>
              </div>
            </div>
          </div>
          <p class="text-muted small mt-4 pt-3 border-top text-center">
            <em>Privacy-first. Precision-focused. Forever free.</em>
          </p>
        </div>
      </section>

      <section id="how-to" class="py-5 border-top">
        <h3 class="fw-bold mb-5 text-center" style="color: var(--color-accent)">How to Use</h3>
        
        <div class="row g-4">
          {#each [
            { step: '01', title: 'Enter Birth Date', desc: 'Use the calendar picker or type directly in YYYY-MM-DD format.' },
            { step: '02', title: 'Add Birth Time', desc: 'Reveal precision inputs by checking "Include exact birth time".' },
            { step: '03', title: 'Select Units', desc: 'Toggle the 7 unit buttons to customize your display results.' },
            { step: '04', title: 'Watch it Live', desc: 'Enable "Seconds" to watch the counter tick in real-time.' },
            { step: '05', title: 'Copy Result', desc: 'Click the clipboard button to get a perfectly formatted string.' },
            { step: '06', title: 'Custom Ranges', desc: 'Switch modes to calculate time between any two dates.' }
          ] as item}
            <div class="col-md-6 col-lg-4">
              <div class="d-flex gap-3">
                <div class="step-number">{item.step}</div>
                <div>
                  <h6 class="fw-bold mb-1">{item.title}</h6>
                  <p class="small text-muted">{item.desc}</p>
                </div>
              </div>
            </div>
          {/each}
        </div>

        <div class="alert alert-glass mt-5 p-4 border-0">
          <div class="d-flex gap-3 align-items-center">
            <i class="bi bi-lightbulb-fill fs-3 text-accent"></i>
            <p class="mb-0 small fw-medium">
              <strong>Pro Tip:</strong> Refreshing the page is a "Hard Reset" privacy feature. Use the randomize button for quick testing of the time integration logic.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" class="py-5 border-top mb-5">
        <h3 class="fw-bold mb-5 text-center" style="color: var(--color-accent)">Frequently Asked Questions</h3>

        <div class="accordion custom-accordion" id="faqAccordion">
          <div class="accordion-item glass mb-3 rounded-4 overflow-hidden border-0">
            <h2 class="accordion-header">
              <button class="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                Is AgeCalc really free and will it stay free?
              </button>
            </h2>
            <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
              <div class="accordion-body text-muted small-text">
                Yes — completely free, forever. No ads, no premium tiers, no hidden costs. It is maintained as a privacy-first public utility.
              </div>
            </div>
          </div>

          <div class="accordion-item glass mb-3 rounded-4 overflow-hidden border-0">
            <h2 class="accordion-header">
              <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                Does AgeCalc collect or send my birth date anywhere?
              </button>
            </h2>
            <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body text-muted small-text">
                No — never. All calculations happen locally in your browser. Your date, time, and settings never leave your device.
              </div>
            </div>
          </div>

          <div class="accordion-item glass mb-3 rounded-4 overflow-hidden border-0">
            <h2 class="accordion-header">
              <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                Why does it handle leap years and month lengths?
              </button>
            </h2>
            <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body text-muted small-text">
                Most calculators simply divide days by 365. AgeCalc subtracts full years, then months (respecting 28/29/30/31-day lengths), then days, ensuring an official result.
              </div>
            </div>
          </div>

          <div class="accordion-item glass mb-3 rounded-4 overflow-hidden border-0">
            <h2 class="accordion-header">
              <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
                Does it work offline?
              </button>
            </h2>
            <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div class="accordion-body text-muted small-text">
                Yes. After the first load, modern browsers cache the static files, allowing you to use the tool without an internet connection.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</main>

<style>
  .text-gradient {
    background: linear-gradient(135deg, var(--color-accent), #2d4a21);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .result-bg-gradient {
    background: linear-gradient(135deg, var(--color-accent), var(--color-accent-hover));
    border: none !important;
  }
  .btn-light-glass {
    background: rgba(255,255,255,0.2);
    border: 1px solid rgba(255,255,255,0.3);
    color: white;
    border-radius: 50px;
    font-weight: 700;
    backdrop-filter: blur(10px);
    transition: 0.3s;
  }
  .btn-light-glass:hover { background: white; color: var(--color-accent); transform: scale(1.05); }
  .result-item { min-width: 100px; }
  .tracking-widest { letter-spacing: 3px; }

  /* --- Section Enhancements --- */
  .accent-line {
    width: 60px;
    height: 4px;
    background: var(--color-accent);
    border-radius: 10px;
  }

  .feature-icon {
    width: 45px;
    height: 45px;
    background: rgba(61, 100, 45, 0.1);
    color: var(--color-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    font-size: 1.4rem;
  }

  .bg-accent-light {
    background: rgba(61, 100, 45, 0.05);
  }

  .text-accent {
    color: var(--color-accent);
  }

  .step-number {
    width: 32px;
    height: 32px;
    background: var(--color-accent);
    color: white;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 0.75rem;
    flex-shrink: 0;
  }

  .alert-glass {
    background: var(--glass-bg);
    backdrop-filter: blur(10px);
    border: 1px solid var(--glass-border) !important;
    border-radius: 18px;
  }

  /* --- Accordion Custom Styling --- */
  .custom-accordion .accordion-button {
    background: transparent;
    color: var(--color-text-main);
    box-shadow: none;
    padding: 1.25rem;
    font-size: 1rem;
  }

  .custom-accordion .accordion-button:not(.collapsed) {
    color: var(--color-accent);
    background: rgba(61, 100, 45, 0.05);
  }

  .custom-accordion .accordion-button::after {
    filter: sepia(100%) hue-rotate(50deg) saturate(1000%); /* Turns icon green */
  }

  .small-text {
    font-size: 0.9rem;
    line-height: 1.6;
  }

  #about p, #how-to p {
    line-height: 1.7;
  }

  section h3 {
    letter-spacing: -0.5px;
  }
</style>
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Getting Started: Calculating Your Age in Seconds | AgeCalc Blog</title>
  <meta name="description" content="Follow this quick guide to start using AgeCalc, enter your birth date and time, select units, and see your live age update in real time." />
  <meta property="og:title" content="Getting Started: Calculating Your Age in Seconds | AgeCalc Blog" />
  <meta property="og:description" content="Follow this quick guide to start using AgeCalc, enter your birth date and time, select units, and see your live age update in real time." />
  <meta property="og:url" content="{base}/blog/posts/post3" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout" style="padding-top: 150px;">
<nav class="breadcrumb-nav" aria-label="breadcrumb">
  <div class="breadcrumb-glass">
    <a href="{base}/" class="breadcrumb-item">
      <i class="bi bi-house-door-fill me-1"></i> Home
    </a>
    
    <span class="breadcrumb-separator">
      <i class="bi bi-chevron-right"></i>
    </span>
    
    <a href="{base}/blog" class="breadcrumb-item">Blog</a>
    
    <span class="breadcrumb-separator">
      <i class="bi bi-chevron-right"></i>
    </span>
    
    <span class="breadcrumb-current" title="Welcome to AgeCalc: A Privacy-First Age Calculator">
      Getting Started...
    </span>
  </div>
</nav>
  <article class="prose">
    <h1>Getting Started: Calculating Your Age in Seconds</h1>

    <p class="post-meta">Published: February 23, 2026</p>

    <p>Using AgeCalc is straightforward. Within seconds of opening the page you can see your precise age and customize it exactly the way you want. Here is a step-by-step walkthrough to get you started quickly.</p>

    <h2>Step 1: Enter Your Birth Date</h2>
    <p>Start by clicking the calendar icon next to the date field. A clean, professional calendar appears. Navigate to your birth month and year using the arrows or dropdowns, then click your birth day. Alternatively, type your date directly in YYYY-MM-DD format and press Enter. The tool immediately validates it and updates the result if valid.</p>

    <h2>Step 2: Add Birth Time (Optional)</h2>
    <p>For precision down to the second, check the box labeled Include exact birth time. Three number fields appear for hours, minutes, and seconds. Enter your known birth time or use the Randomize button to fill them with random valid values. This is useful when you want to see how much difference a few hours makes or when testing the tool.</p>

    <h2>Step 3: Choose Which Units to Display</h2>
    <p>Below the input area you see a row of buttons: Years, Months, Weeks, Days, Hours, Minutes, Seconds. By default Years, Months, and Days are selected. Click any button to add or remove that unit. The result updates instantly. You can show only total seconds, or mix calendar units like years with precise time units like minutes — any combination works.</p>

    <h3>Live Updates</h3>
    <p>Once seconds are selected, the result refreshes every second so you can watch your age literally ticking up. Without seconds the display still updates smoothly whenever a minute, hour, or day rolls over. This live behavior makes AgeCalc feel dynamic and engaging.</p>

    <h2>Step 4: Copy and Share</h2>
    <p>When you like the result, click the Copy to clipboard button. The formatted string (for example 35 years, 4 months, 12 days) is copied so you can paste it into messages, documents, or social posts. The button briefly changes to Copied! to confirm success.</p>

    <p>That is it. You now know how to use the core features. Try different combinations, switch to custom range mode to measure time between any two dates, and enjoy the precision and privacy that AgeCalc provides.</p>

    <p class="italic-note">Continue reading to understand what each unit combination really means.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 900px;
    margin: 0 auto;
    padding-top: 2rem;
    padding-bottom: 5rem;
  }

  .prose {
    line-height: 1.8;
    color: var(--color-text-main);
  }

  .prose .post-meta {
    color: var(--color-text-muted);
    font-size: 0.95rem;
    margin-bottom: 2.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(100, 100, 100, 0.15);
  }

  .prose h1 {
    font-size: 2.6rem;
    font-weight: 700;
    color: var(--color-accent);
    margin-bottom: 1.2rem;
    line-height: 1.15;
  }

  .prose h2 {
    font-size: 1.95rem;
    font-weight: 600;
    color: var(--color-accent);
    margin: 3rem 0 1.2rem;
    padding-bottom: 0.6rem;
    border-bottom: 1px solid rgba(61, 100, 45, 0.15);
  }

  .prose p {
    margin-bottom: 1.4rem;
    color: var(--color-text-main);
  }

  .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    text-align: center;
    margin: 3.5rem auto 1rem;
    font-size: 1.05rem;
    max-width: 80%;
    padding: 1rem;
    border-radius: 12px;
    background: rgba(61, 100, 45, 0.05);
  }

  .breadcrumb-nav {
    margin-bottom: 2.5rem;
    display: flex;
  }

  .breadcrumb-glass {
    display: inline-flex;
    align-items: center;
    padding: 0.6rem 1.2rem;
    background: var(--glass-bg);
    backdrop-filter: blur(8px);
    border: 1px solid var(--glass-border);
    border-radius: 50px;
    box-shadow: var(--glass-shadow);
    font-size: 0.85rem;
    gap: 0.5rem;
  }

  .breadcrumb-item {
    color: var(--color-accent);
    text-decoration: none;
    font-weight: 600;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
  }

  .breadcrumb-item:hover {
    color: var(--color-accent-hover);
    transform: translateY(-1px);
  }

  .breadcrumb-separator {
    color: var(--color-text-muted);
    font-size: 0.7rem;
    opacity: 0.5;
    display: flex;
    align-items: center;
  }

  .breadcrumb-current {
    color: var(--color-text-muted);
    font-weight: 500;
    /* Keeps the breadcrumb from getting too long on mobile */
    max-width: 200px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @media (max-width: 576px) {
    .breadcrumb-current {
      max-width: 120px;
    }
    .breadcrumb-glass {
      padding: 0.5rem 1rem;
    }
  }
</style>
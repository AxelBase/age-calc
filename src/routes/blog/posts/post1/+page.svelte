<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Welcome to AgeCalc: A Privacy-First Age Calculator | AgeCalc Blog</title>
  <meta name="description" content="Learn how AgeCalc delivers instant, accurate age calculations entirely in your browser with complete privacy and no data collection." />
  <meta property="og:title" content="Welcome to AgeCalc: A Privacy-First Age Calculator | AgeCalc Blog" />
  <meta property="og:description" content="Learn how AgeCalc delivers instant, accurate age calculations entirely in your browser with complete privacy and no data collection." />
  <meta property="og:url" content="{base}/blog/posts/post1" />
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
      Welcome to AgeCalc...
    </span>
  </div>
</nav>
  <article class="prose">
    <h1>Welcome to AgeCalc: A Privacy-First Age Calculator</h1>

    <p class="post-meta">Published: February 23, 2026</p>

    <p>AgeCalc is a simple yet powerful web tool that tells you exactly how old you are — down to the second if you want — without ever sending your personal information anywhere. Everything happens right inside your browser. No accounts, no tracking, no servers involved. This makes it ideal for anyone who values privacy while needing quick, trustworthy age or duration results.</p>

    <p>When you open AgeCalc, you immediately see a clean interface with a professional date picker. You can click to select your birth date from a calendar or simply type it in the YYYY-MM-DD format. The tool validates your input instantly so mistakes are caught early. If you want even greater precision, just check the box to include birth time and fill in hours, minutes, and seconds. There is even a randomize button that instantly fills in a random valid time — perfect for testing or just having fun with different scenarios.</p>

    <h2>Why Privacy Matters Here</h2>
    <p>Many online age calculators ask for your birth date and then process it on a remote server. That means your date of birth travels across the internet and could potentially be logged or misused. AgeCalc eliminates that risk completely. The moment you load the page, all calculations are performed locally using only the data you enter. Once you close the tab, nothing is stored or remembered.</p>

    <h3>Core Features at a Glance</h3>
    <ul>
      <li>Instant live updating results that refresh automatically</li>
      <li>Choice of units: years, months, days, weeks, hours, minutes, seconds — mix and match any combination</li>
      <li>Calendar-aware math that correctly handles leap years and different month lengths</li>
      <li>Custom date range mode for calculating time between any two dates</li>
      <li>One-click copy of the formatted result for easy sharing</li>
    </ul>

    <p>The default view shows completed years, months, and days — the most natural way most people think about age. But you can switch to total-only views like pure days or weeks with a couple of clicks. When you include time, the tool seamlessly adds hours, minutes, and seconds to the breakdown. The result stays accurate no matter which options you choose.</p>

    <h2>Who Uses AgeCalc?</h2>
    <p>People use it for fun (how old am I in seconds?), for milestones (days until retirement), for curiosity (exact age difference between two people), or simply because they want a reliable tool that respects their privacy. Because it works offline after the first load and requires no login, it is always available when you need it.</p>

    <p>AgeCalc proves that powerful, precise utilities do not need to compromise on user privacy. Give it a try today and see just how accurate and responsive a browser-based calculator can be.</p>

    <p class="italic-note">More detailed guides on specific features coming soon.</p>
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

  .prose ul {
    list-style: none;
    padding-left: 1.8rem;
    margin-bottom: 1.6rem;
  }

  .prose ul li {
    margin-bottom: 0.8rem;
    position: relative;
    padding-left: 1.6rem;
  }

  .prose ul li::before {
    content: "→";
    position: absolute;
    left: 0;
    color: var(--color-accent);
    font-weight: bold;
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
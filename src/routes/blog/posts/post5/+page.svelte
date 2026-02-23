<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Using the Custom Date Range Mode | AgeCalc Blog</title>
  <meta name="description" content="Learn how to use AgeCalc's custom date range feature to measure precise time differences between any two dates with the same accuracy as the main calculator." />
  <meta property="og:title" content="Using the Custom Date Range Mode | AgeCalc Blog" />
  <meta property="og:description" content="Learn how to use AgeCalc's custom date range feature to measure precise time differences between any two dates with the same accuracy as the main calculator." />
  <meta property="og:url" content="{base}/blog/posts/post5" />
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
      Using the Custom...
    </span>
  </div>
</nav>
  <article class="prose">
    <h1>Using the Custom Date Range Mode</h1>

    <p class="post-meta">Published: February 23, 2026</p>

    <p>While the main AgeCalc page focuses on your current age from birth, the custom date range mode lets you calculate the exact duration between any two points in time. This turns the tool into a general-purpose time difference calculator that is just as precise and private.</p>

    <p>To access it, click the link Try Custom Date Range Calculator at the bottom of the home page. You will see two identical input sections labeled Start Date and End Date. Enter the earlier date in the Start section and the later one in the End section. The process is the same as the main calculator: use the calendar picker, type YYYY-MM-DD, and optionally include time for both dates.</p>

    <h2>Common Scenarios</h2>
    <p>People use this mode for many reasons. You might want to know how long it has been since a wedding anniversary, how many days until a project deadline, the exact age gap between two family members, or the duration of a past event like a vacation. Because the same math engine powers both modes, the results are consistent whether you are measuring from birth or between arbitrary dates.</p>

    <h3>Time Inclusion and Precision</h3>
    <p>Check Include time on either or both sides to enable hours, minutes, and seconds. If only one side has time, AgeCalc assumes midnight for the other. The randomize button works here too, making it easy to test different times without typing. When seconds are selected in the unit choices, the live counter updates every second, showing the duration growing in real time.</p>

    <h2>Error Handling</h2>
    <p>If the end date is before the start date, AgeCalc displays a clear message: End date is before start date. This prevents confusing negative results and guides you to swap the dates if needed. All other behaviors—unit selection, copy button, singular/plural formatting—work exactly the same as on the main page.</p>

    <p>The custom range mode keeps everything client-side and stateless. No data is saved between sessions, so each visit starts fresh. This simplicity combined with high precision makes it reliable for both casual and serious use cases.</p>

    <p>Try measuring something meaningful to you—perhaps days since a major life event or hours until an upcoming milestone—and see how intuitive and accurate the results feel.</p>

    <p class="italic-note">The next article explains the randomize feature in more detail.</p>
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
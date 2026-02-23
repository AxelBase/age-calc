<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'Welcome to AgeCalc: A Privacy-First Age Calculator',
      description: 'Discover how this fully client-side tool instantly computes your precise age with zero data leaving your browser — perfect for quick, secure calculations.'
    },
    {
      href: '/blog/posts/post2',
      title: 'How AgeCalc Achieves Calendar-Aware Precision',
      description: 'Learn why the tool correctly handles leap years, varying month lengths, and exact day counts when breaking down age into years, months, and days.'
    },
    {
      href: '/blog/posts/post3',
      title: 'Getting Started: Calculating Your Age in Seconds',
      description: 'Step-by-step walkthrough — enter your birth date, optionally add time, choose units, and watch the live counter update in real time.'
    },
    {
      href: '/blog/posts/post4',
      title: 'Understanding the Different Unit Combinations',
      description: 'Explore what happens when you select only total days, weeks, or mix calendar-aware years/months with precise hours/minutes/seconds — and why results stay accurate.'
    },
    {
      href: '/blog/posts/post5',
      title: 'Using the Custom Date Range Mode',
      description: 'Calculate any duration between two dates — ideal for anniversaries, project timelines, or age differences — with the same live precision as the main calculator.'
    },
    {
      href: '/blog/posts/post6',
      title: 'Randomizing Birth Time for Fun & Testing',
      description: 'See how the randomize button adds realistic time variation to your birth date, enabling sub-day precision without manual entry every time.'
    },
    {
      href: '/blog/posts/post7',
      title: 'Live Updates & Copying Results Explained',
      description: 'How the result refreshes every second when seconds are enabled, why settings reset on reload, and the easiest way to copy formatted age strings for sharing.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | AgeCalc Insights</title>
  <meta name="description" content="Tips, explanations, and deep dives into using AgeCalc — the precise, fully client-side age and duration calculator." />
</svelte:head>

<div class="container fade-in blog-index py-5">
  <header class="blog-header text-center mb-5" style="padding-top: 100px;">
    <h1><i class="bi bi-journal-richtext me-2"></i> Blog: AgeCalc Insights</h1>
    <p class="subtitle lead text-muted mx-auto" style="max-width: 720px;">
      Practical guides and explanations about calculating age and durations with maximum precision — all happening instantly in your browser, with complete privacy.
      <br class="d-none d-md-block" />
      Built for anyone who wants accurate, customizable, real-time results without any tracking or server dependency.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card shadow-sm border-0 h-100 text-decoration-none">
        <div class="card-body d-flex flex-column">
          <h2 class="post-title card-title h4 mb-3">{post.title}</h2>
          <p class="post-description text-muted flex-grow-1 mb-3">{post.description}</p>
          <span class="read-more text-primary fw-bold mt-auto">
            Read more →
          </span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 2rem;
    padding-bottom: 6rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3.5rem;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid rgba(100, 100, 100, 0.12);
  }

  .blog-header h1 {
    font-size: 2.8rem;
    font-weight: 700;
    margin-bottom: 1.25rem;
    color: var(--color-accent);
  }

  .subtitle {
    font-size: 1.15rem;
    line-height: 1.75;
    color: var(--color-text-muted);
    max-width: 760px;
    margin: 0 auto;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.75rem;
  }

  .post-card {
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-lg);
    box-shadow: var(--glass-shadow);
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275),
                box-shadow 0.3s ease,
                background 0.4s ease;
    overflow: hidden;
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
  }

  .post-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  }

  .post-card .card-body {
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .post-title {
    font-size: 1.4rem;
    font-weight: 600;
    margin-bottom: 0.9rem;
    color: var(--color-accent);
    transition: color 0.25s ease;
  }

  .post-card:hover .post-title {
    color: var(--color-accent-hover);
  }

  .post-description {
    color: var(--color-text-muted);
    flex-grow: 1;
    margin-bottom: 1.25rem;
    line-height: 1.65;
    font-size: 0.98rem;
  }

  .read-more {
    color: var(--color-accent);
    font-weight: 600;
    font-size: 0.95rem;
    align-self: flex-start;
    transition: transform 0.3s ease, color 0.25s ease;
  }

  .post-card:hover .read-more {
    transform: translateX(8px);
    color: var(--color-accent-hover);
  }
</style>
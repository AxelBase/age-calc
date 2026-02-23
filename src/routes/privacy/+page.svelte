<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | AgeCalc</title>
  <meta name="description" content="AgeCalc is a fully client-side age calculator that collects no personal data, stores nothing, and never transmits information." />
  <meta property="og:title" content="Privacy Policy | AgeCalc" />
  <meta property="og:description" content="AgeCalc is a fully client-side age calculator that collects no personal data, stores nothing, and never transmits information." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout py-5" >
<nav class="breadcrumb-nav" aria-label="breadcrumb" style="padding-top: 100px;">
  <div class="breadcrumb-glass">
    <a href="{base}/" class="breadcrumb-item">
      <i class="bi bi-house-door-fill me-1"></i> Home
    </a>
    
    <span class="breadcrumb-separator">
      <i class="bi bi-chevron-right"></i>
    </span>
    
    <a href="{base}/privacy" class="breadcrumb-item">Privacy</a>
    
  </div>
</nav>
  <article class="prose mx-auto" style="max-width: 800px;">
    <h1>Privacy Policy</h1>

    <p class="post-meta text-muted">Effective Date: February 23, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to <strong>AgeCalc</strong>, a simple, precise, and completely client-side web utility for calculating age and time durations. We are deeply committed to your privacy. Because AgeCalc runs <strong>entirely in your browser</strong> using only JavaScript, <strong>we collect, store, process, or transmit absolutely no personal information</strong> from you — ever. This Privacy Policy explains our zero-data-collection approach in clear detail so you can use the tool with complete confidence.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>AgeCalc is intentionally designed with <strong>zero server interaction</strong>. We do not collect:</p>
    <ul>
      <li><strong>Personal data</strong> such as name, email, date of birth, birth time, or any other identifying information</li>
      <li><strong>Technical data</strong> including IP address, browser fingerprint, device type, operating system, or screen resolution</li>
      <li><strong>Usage analytics</strong> — no page views, session duration, clicks, or feature interactions are tracked</li>
      <li><strong>Input data</strong> — the dates and times you enter remain exclusively on your device and are never sent anywhere</li>
    </ul>
    <p class="my-3">All calculations happen locally. When you close the tab or refresh the page, everything is forgotten. There are <strong>no servers</strong>, no databases, and no logs.</p>

    <h2>3. How AgeCalc Works</h2>
    <p>When you visit AgeCalc:</p>
    <ul>
      <li>Your browser downloads static HTML, CSS, and JavaScript files</li>
      <li>All date parsing, duration math, and live updates occur using the browser’s built-in <strong>Date</strong> object</li>
      <li>Any temporary values (e.g., your selected date or unit preferences) exist only in memory during your session</li>
      <li>Features like “Copy to clipboard” use the browser’s native Clipboard API — nothing is sent externally</li>
    </ul>

    <h2>4. Cookies, Tracking & Third Parties</h2>
    <p>AgeCalc uses <strong>no cookies</strong>, no localStorage (except transient browser caching of static assets), no tracking pixels, no analytics scripts (Google Analytics, Matomo, etc.), and no third-party services that collect data. The only external resources are public CDNs for Bootstrap CSS/icons — these do not track users.</p>

    <h2>5. Children’s Privacy</h2>
    <p>AgeCalc is not directed to children under 13. We do not knowingly collect data from anyone under 13 because we collect no data at all.</p>

    <h2>6. International Users & Compliance</h2>
    <p>Because <strong>no personal data is collected or processed</strong>, AgeCalc complies by design with major privacy frameworks including <strong>GDPR</strong>, <strong>CCPA/CPRA</strong>, <strong>PIPEDA</strong>, and similar laws. There is simply no personal data to protect, transfer, or delete.</p>

    <h2>7. Changes to This Policy</h2>
    <p>We may update this Privacy Policy occasionally to reflect changes in law or our (non-existent) data practices. The updated version will be posted here with a new effective date. Continued use after changes constitutes acceptance.</p>

    <h2>8. Contact</h2>
    <p>If you have questions about this Privacy Policy, feel free to reach out via the project’s public GitHub repository issues (linked in footer).</p>

    <p class="italic-note mt-5 text-center">AgeCalc exists to give you <strong>accurate time calculations with zero privacy compromise</strong>. Thank you for trusting us with your curiosity.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 900px;
    margin: 0 auto;
    padding: 2.5rem 1rem 5rem;
  }.breadcrumb-nav {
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

  @media (max-width: 576px) {

    .breadcrumb-glass {
      padding: 0.5rem 1rem;
    }
  }

  .prose {
    line-height: 1.82;
    color: var(--color-text-main);
  }

  .prose .post-meta {
    display: block;
    color: var(--color-text-muted);
    font-size: 0.96rem;
    margin: 0 0 2.2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(100, 100, 100, 0.12);
  }

  .prose h1 {
    font-size: 2.6rem;
    font-weight: 700;
    color: var(--color-accent);
    margin: 0 0 1.1rem;
    line-height: 1.15;
  }

  .prose h2 {
    font-size: 1.9rem;
    font-weight: 600;
    color: var(--color-accent);
    margin: 3rem 0 1.1rem;
    padding-bottom: 0.6rem;
    border-bottom: 1px solid rgba(61, 100, 45, 0.14);
  }

  .prose p {
    margin-bottom: 1.35rem;
    font-size: 1.05rem;
  }

  .prose ul {
    list-style: none;
    padding-left: 1.6rem;
    margin: 1.2rem 0 1.8rem;
  }

  .prose ul li {
    margin-bottom: 0.85rem;
    position: relative;
    padding-left: 1.7rem;
    font-size: 1.04rem;
  }

  .prose ul li::before {
    content: "→";
    position: absolute;
    left: 0;
    color: var(--color-accent);
    font-weight: 600;
  }

  .prose strong {
    color: var(--color-text-main);
    font-weight: 600;
  }

  .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    text-align: center;
    margin: 3.5rem auto 1.5rem;
    font-size: 1.05rem;
    max-width: 80%;
    padding: 1.2rem;
    border-radius: 12px;
    background: rgba(61, 100, 45, 0.05);
  }
</style>
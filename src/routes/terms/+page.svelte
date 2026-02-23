<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | AgeCalc</title>
  <meta name="description" content="Terms of use for AgeCalc — a free, client-side, no-data-collection age and duration calculator." />
  <meta property="og:title" content="Terms and Conditions | AgeCalc" />
  <meta property="og:description" content="Terms of use for AgeCalc — a free, client-side, no-data-collection age and duration calculator." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout py-5">
<nav class="breadcrumb-nav" aria-label="breadcrumb" style="padding-top: 100px;">
  <div class="breadcrumb-glass">
    <a href="{base}/" class="breadcrumb-item">
      <i class="bi bi-house-door-fill me-1"></i> Home
    </a>
    
    <span class="breadcrumb-separator">
      <i class="bi bi-chevron-right"></i>
    </span>
    
    <a href="{base}/terms" class="breadcrumb-item">Terms</a>
    
  </div>
</nav>

  <article class="prose mx-auto" style="max-width: 900px;">
    <h1>Terms and Conditions</h1>

    <p class="post-meta text-muted">Effective Date: February 23, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using <strong>AgeCalc</strong> (the “Service”), you agree to be bound by these Terms and Conditions (“Terms”). If you do not agree, you must not use the Service. These Terms constitute a legally binding agreement between you and the operator of AgeCalc.</p>

    <h2>2. Description of Service</h2>
    <p>AgeCalc is a <strong>free, open-source, client-side web utility</strong> that calculates age and time durations based on dates and times you provide. All processing occurs in your browser. The Service is provided “as is” with no warranties of any kind.</p>

    <h2>3. Eligibility</h2>
    <p>You must be at least 13 years old to use AgeCalc. By using the Service, you represent that you meet this requirement and have the legal capacity to agree to these Terms.</p>

    <h2>4. User Conduct</h2>
    <p>You agree not to:</p>
    <ul>
      <li>Use the Service for any unlawful purpose</li>
      <li>Attempt to reverse-engineer, decompile, or extract source code</li>
      <li>Interfere with or disrupt the Service or anyone else’s use</li>
      <li>Impersonate any person or entity</li>
    </ul>

    <h2>5. No Data Collection</h2>
    <p>As stated in our <a href="{base}/privacy">Privacy Policy</a>, we collect <strong>no personal data</strong>. You are solely responsible for any information you input into the tool. AgeCalc does not store, log, or transmit your dates, times, or any other input.</p>

    <h2>6. Intellectual Property</h2>
    <p>The design, text, graphics, and code of AgeCalc are owned by the creator or licensed accordingly. You may not copy, modify, distribute, sell, or create derivative works without explicit permission, except as allowed under applicable open-source licenses (see repository for details).</p>

    <h2>7. Disclaimer of Warranties</h2>
    <p>The Service is provided “as is” and “as available” without warranties of any kind, express or implied, including but not limited to accuracy, reliability, or fitness for a particular purpose. Calculations depend on correct user input and browser date/time settings.</p>

    <h2>8. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use AgeCalc, even if advised of the possibility of such damages.</p>

    <h2>9. Changes to the Service or Terms</h2>
    <p>We may modify, suspend, or discontinue AgeCalc at any time without notice or liability. We may also update these Terms; continued use after changes constitutes acceptance of the new Terms.</p>

    <h2>10. Governing Law</h2>
    <p>These Terms are governed by the laws of the country in which the operator resides, without regard to conflict of law principles.</p>

    <h2>11. Contact</h2>
    <p>Questions about these Terms should be directed via the public GitHub repository issues (linked in footer).</p>

    <p class="italic-note mt-5 text-center">Thank you for using AgeCalc responsibly. Enjoy precise, private time calculations.</p>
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
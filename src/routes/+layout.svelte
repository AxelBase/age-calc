<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';
  
  let isDropdownOpen = false;
  let currentTheme = 'light';

  const currentYear = new Date().getFullYear();

  function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.dataset.bsTheme = currentTheme;
  }

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return { 
      destroy() { document.removeEventListener('click', handleClick, true); } 
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1050;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm">
    
    <div class="d-flex align-items-center gap-2 gap-md-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="nav-logo" style="height: 35px;" />
        <span class="fw-bold fs-5 brand-name">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 border-0 px-3 px-md-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
          <span class="d-sm-none fw-semibold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown glass mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount"
            >
              Buy via Crypto (BTC)
            </a>
          </div>
        {/if}
      </div>

      <button class="btn-theme-toggle ms-1" on:click={toggleTheme} aria-label="Toggle Theme">
        <i class="bi {currentTheme === 'light' ? 'bi-moon-stars-fill' : 'bi-sun-fill'}"></i>
      </button>
    </div>

    <ul class="nav d-none d-lg-flex align-items-center gap-2 m-0">
      <li><a class="nav-link-custom" href="{base}/">Home</a></li>
      <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
      <li><a class="nav-link-custom" href="{base}/#how-to">How to use</a></li>
      <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
      <li class="ms-2">
        <a class="btn btn-primary px-4 rounded-pill" href="{base}/blog">Blog</a>
      </li>
    </ul>
  </nav>
</header>

<slot />

<footer class="glass border-top py-4 mt-5">
  <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center small text-muted">
    <span>&copy; {currentYear} AxelBase Age Calculator</span>
    <div class="d-flex gap-4 mt-2 mt-sm-0">
      <a href="{base}/privacy" class="footer-link">Privacy Policy</a>
      <a href="{base}/terms" class="footer-link">Terms & Conditions</a>
    </div>
  </div>
</footer>

<style>
  /* Logo Animations */
  .nav-logo { transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
  .logo-group:hover .nav-logo { transform: rotate(15deg) scale(1.1); }
  
  .brand-name { color: var(--color-accent); letter-spacing: -0.5px; }

  /* Navigation Links */
  .nav-link-custom {
    padding: 0.5rem 1rem;
    color: var(--color-text-muted);
    font-weight: 600;
    text-decoration: none;
    transition: color 0.3s;
    position: relative;
  }
  .nav-link-custom:hover { color: var(--color-accent); }
  .nav-link-custom::after {
    content: ''; position: absolute; width: 0; height: 2px; 
    bottom: 5px; left: 50%; background: var(--color-accent);
    transition: all 0.3s; transform: translateX(-50%);
  }
  .nav-link-custom:hover::after { width: 50%; }

  /* Buy Me A Coffee Button - Sample Style with AxelBase Yellow */
  .bmac-button {
    background: #FFDD00;
    color: #3d3d3d;
    font-size: 0.85rem;
    transition: all 0.3s ease;
  }
  .bmac-button:hover {
    background: #ffea5e;
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(255, 221, 0, 0.3);
  }

  /* Dropdown - Sample Structure with Glassmorphism */
  .bmac-dropdown {
    position: absolute;
    top: 110%;
    left: 50%;
    transform: translateX(-50%);
    width: 240px;
    border-radius: 16px;
    overflow: hidden;
    z-index: 1100;
    border: 1px solid var(--glass-border);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.95rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(61, 100, 45, 0.08); /* Fern Green tint from theme */
    color: var(--color-accent);
    padding-left: 28px; /* The "slide" effect from sample */
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--color-accent);
    font-size: 1.1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--color-accent);
    border-top: 1px solid var(--glass-border);
    justify-content: center !important;
  }

  /* Theme Toggle */
  .btn-theme-toggle {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    width: 38px;
    height: 38px;
    border-radius: 50%;
    color: var(--color-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;
  }
  .btn-theme-toggle:hover { 
    transform: rotate(20deg) scale(1.1); 
    background: var(--color-accent); 
    color: white; 
  }

  .footer-link { 
    text-decoration: none; 
    color: var(--color-text-muted); 
    transition: color 0.3s; 
  }
  .footer-link:hover { color: var(--color-accent); }
</style>
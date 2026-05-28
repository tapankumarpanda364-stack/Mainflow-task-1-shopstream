const root = document.getElementById('root');

root.innerHTML = `
  <main class="shell">
    <section class="hero">
      <div>
        <p class="eyebrow">ShopStream</p>
        <h1>Connected and running.</h1>
        <p class="lede">Your local storefront shell is live. The backend health check is wired to <code>/api/health</code>.</p>
      </div>
      <button id="check-api" type="button">Check API</button>
      <p id="status" class="status">Waiting to check server...</p>
    </section>
  </main>
`;

const status = document.getElementById('status');
document.getElementById('check-api').addEventListener('click', async () => {
  status.textContent = 'Checking...';
  try {
    const response = await fetch('/api/health');
    const data = await response.json();
    status.textContent = data.ok ? 'API connected successfully.' : 'API responded, but not OK.';
  } catch (error) {
    status.textContent = 'API check failed.';
  }
});

(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const skipPages = ['login.html', 'register.html'];

  // Highlight whichever nav item matches the current page, wherever it lives
  // (side nav, bottom nav, etc). Runs even on pages with no sidebar.
  function highlightActiveNav() {
    document.querySelectorAll('.nav-item').forEach((link) => {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  if (!skipPages.includes(currentPage)) {
    highlightActiveNav();
  }

  const shell = document.querySelector('.app-shell');

  if (!shell || document.querySelector('.dashboard-layout') || skipPages.includes(currentPage)) {
    return;
  }

  const layout = document.createElement('div');
  layout.className = 'dashboard-layout';

  const currentUser = window.SkinifyAuth && typeof window.SkinifyAuth.getCurrentUser === 'function'
    ? window.SkinifyAuth.getCurrentUser()
    : null;
  const isAdmin = Boolean(currentUser && currentUser.isAdmin);

  const aside = document.createElement('aside');
  aside.className = 'side-nav';
  aside.innerHTML = `
    <div class="side-brand">
      <p class="greeting">Store dashboard</p>
      <h2 class="title small">Skinify</h2>
    </div>
    <nav class="side-nav-links">
      ${isAdmin ? '<a href="admin.html" class="nav-item">🛠 Manage products</a>' : ''}
      ${isAdmin ? '<a href="report.html" class="nav-item">📊 Sales report</a>' : ''}
      ${isAdmin ? '<a href="stock.html" class="nav-item">📦 Stock</a>' : ''}
      <a href="index.html" class="nav-item">🏠 Home</a>
      <a href="all-products.html" class="nav-item">💄 Products</a>
      <a href="skin-test.html" class="nav-item">✨ Skin Test</a>
      <a href="favorites.html" class="nav-item">🕘 History</a>
      <a href="cart.html" class="nav-item">🛒 Cart</a>
      <a href="profile.html" class="nav-item">👤 Profile</a>
      <a href="#" class="nav-item logout-link" data-action="logout">🚪 Logout</a>
    </nav>
  `;

  const main = document.createElement('div');
  main.className = 'dashboard-main';

  shell.parentNode.insertBefore(layout, shell);
  layout.appendChild(aside);
  layout.appendChild(main);
  main.appendChild(shell);

  const logoutLink = aside.querySelector('[data-action="logout"]');
  if (logoutLink) {
    logoutLink.addEventListener('click', (event) => {
      event.preventDefault();
      if (window.SkinifyAuth && typeof window.SkinifyAuth.requestLogoutConfirmation === 'function') {
        window.SkinifyAuth.requestLogoutConfirmation();
      } else if (window.localStorage) {
        const confirmed = window.confirm('Are you sure you want to log out?');
        if (confirmed) {
          localStorage.removeItem('skinifyCurrentUser');
          window.location.href = 'login.html';
        }
      }
    });
  }

  highlightActiveNav();
})();

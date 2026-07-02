/* ============================================================
   BIBLIOVERSE — APP.JS (Main Controller)
   Orchestrates: theme, navigation, books grid, search,
   filter, book modal, action buttons, toasts, auth state
   ============================================================ */
'use strict';

/* ================================================================
   TOAST SYSTEM
   ================================================================ */
const Toast = (() => {
  const container = document.getElementById('toast-container');
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };

  function show(msg, type = 'info', duration = 4000) {
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || '📢'}</span>
      <span class="toast-msg">${msg}</span>
      <span class="toast-close" aria-label="Dismiss notification">✕</span>
    `;
    container.appendChild(toast);

    const dismiss = () => {
      toast.classList.add('out');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    };
    toast.querySelector('.toast-close').addEventListener('click', dismiss);
    setTimeout(dismiss, duration);
  }

  return { show };
})();

window.Toast = Toast;


/* ================================================================
   THEME TOGGLE
   ================================================================ */
(function initTheme() {
  const html        = document.documentElement;
  const toggleBtn   = document.getElementById('theme-toggle');
  const saved       = localStorage.getItem('bv_theme') || 'dark';

  html.setAttribute('data-theme', saved);

  toggleBtn?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('bv_theme', next);
    Toast.show(`Switched to ${next} mode`, 'info', 2000);
  });
})();


/* ================================================================
   NAVIGATION
   ================================================================ */
(function initNav() {
  const hamburger  = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks   = document.querySelectorAll('.nav-link, .mobile-menu a');

  hamburger?.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
  });

  /* Close mobile menu on link click */
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  /* Smooth close on outside click */
  document.addEventListener('click', e => {
    if (!e.target.closest('#nav-hamburger') && !e.target.closest('#mobile-menu')) {
      mobileMenu?.classList.remove('open');
      hamburger?.classList.remove('open');
    }
  });
})();


/* ================================================================
   AUTH BUTTON WIRING
   ================================================================ */
(function initAuthButtons() {
  const openLogin  = ids => ids.forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => AuthModal.open('login'));
  });
  const openSignup = ids => ids.forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => AuthModal.open('signup'));
  });

  openLogin(['btn-login', 'mob-login', 'gate-signin', 'footer-login']);
  openSignup(['btn-signup', 'mob-signup', 'gate-signup', 'footer-signup']);
})();


/* ================================================================
   BOOKS GRID
   ================================================================ */
const BooksGrid = (() => {
  const grid        = document.getElementById('books-grid');
  const noResults   = document.getElementById('no-results');
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  const loadMoreBtn = document.getElementById('load-more-btn');
  const chips       = document.querySelectorAll('.chip');

  let currentFilter = 'all';
  let currentQuery  = '';
  let displayCount  = 12;
  const PAGE_SIZE   = 6;

  /* ── Render ── */
  function render(animate = true) {
    if (!grid) return;
    const filtered = filterBooks(ALL_BOOKS, currentQuery, currentFilter);
    const visible  = filtered.slice(0, displayCount);

    grid.innerHTML = '';

    if (filtered.length === 0) {
      noResults?.classList.remove('hidden');
      if (loadMoreBtn) loadMoreBtn.style.display = 'none';
      return;
    }
    noResults?.classList.add('hidden');

    const cards = [];
    visible.forEach(book => {
      const card = buildBookCard(book, Library.isSaved(book.id), Library.isBookmarked(book.id));
      grid.appendChild(card);
      cards.push(card);
    });

    if (animate && typeof window.animateBooksGrid === 'function') {
      window.animateBooksGrid(cards);
    }

    /* Load more button visibility */
    if (loadMoreBtn) {
      loadMoreBtn.style.display = filtered.length > displayCount ? 'inline-flex' : 'none';
    }
  }

  /* ── Search ── */
  let searchTimer;
  searchInput?.addEventListener('input', e => {
    currentQuery = e.target.value;
    displayCount = 12;
    searchClear?.classList.toggle('visible', currentQuery.length > 0);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => render(), 250);
  });

  searchClear?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    currentQuery = '';
    searchClear.classList.remove('visible');
    displayCount = 12;
    render();
    searchInput?.focus();
  });
  searchClear?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') searchClear.click();
  });

  /* ── Filter chips ── */
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter;
      displayCount  = 12;
      render();
    });
  });

  /* ── Load more ── */
  loadMoreBtn?.addEventListener('click', () => {
    displayCount += PAGE_SIZE;
    render(false);
    gsap?.from(
      Array.from(grid.children).slice(-PAGE_SIZE),
      { opacity:0, y:30, stagger:0.07, duration:0.5, ease:'power3.out' }
    );
  });

  /* ── Action buttons (event delegation) ── */
  grid?.addEventListener('click', e => {
    const saveBtn = e.target.closest('.save-btn');
    const bkBtn   = e.target.closest('.bookmark-btn');

    if (saveBtn) {
      e.stopPropagation();
      if (!Auth.isLoggedIn()) {
        Toast.show('Please sign in to save books 📚', 'warning');
        AuthModal.open('login');
        return;
      }
      const id = parseInt(saveBtn.dataset.bookId, 10);
      handleSave(id, saveBtn);
    }

    if (bkBtn) {
      e.stopPropagation();
      if (!Auth.isLoggedIn()) {
        Toast.show('Please sign in to bookmark books 🔖', 'warning');
        AuthModal.open('login');
        return;
      }
      const id = parseInt(bkBtn.dataset.bookId, 10);
      handleBookmark(id, bkBtn);
    }
  });

  function handleSave(id, btn) {
    if (Library.isSaved(id)) {
      Library.removeBook(id);
      btn.classList.remove('active');
      btn.innerHTML = '➕ Save';
      btn.setAttribute('aria-label', 'Add to library');
      Toast.show('Book removed from your library', 'info', 2500);
    } else {
      Library.addBook(id);
      btn.classList.add('active');
      btn.innerHTML = '✅ Saved';
      btn.setAttribute('aria-label', 'Remove from library');
      Toast.show('Book added to your library! 📚', 'success', 2500);
      /* fly animation on the card cover */
      const card = btn.closest('.book-card');
      const emoji = card?.querySelector('.book-cover-emoji');
      if (emoji) {
        const clone = emoji.cloneNode(true);
        clone.style.cssText = `
          position:fixed; z-index:5000; font-size:2rem; pointer-events:none;
          left:${emoji.getBoundingClientRect().left}px;
          top:${emoji.getBoundingClientRect().top}px;
        `;
        document.body.appendChild(clone);
        clone.classList.add('fly-animation');
        clone.addEventListener('animationend', () => clone.remove());
      }
    }
    Dashboard?.refresh();
  }

  function handleBookmark(id, btn) {
    if (Library.isBookmarked(id)) {
      Library.removeBookmark(id);
      btn.classList.remove('active');
      btn.innerHTML = '🏷️ Mark';
      btn.setAttribute('aria-label', 'Bookmark');
      Toast.show('Bookmark removed', 'info', 2500);
    } else {
      Library.addBookmark(id);
      btn.classList.add('active');
      btn.innerHTML = '🔖 Marked';
      btn.setAttribute('aria-label', 'Remove bookmark');
      Toast.show('Bookmarked for later! 🔖', 'success', 2500);
      btn.classList.add('bookmark-anim');
      setTimeout(() => btn.classList.remove('bookmark-anim'), 500);
    }
    Dashboard?.refresh();
  }

  /* ── Sync button states after library changes ── */
  function syncActionButtons() {
    grid?.querySelectorAll('.save-btn').forEach(btn => {
      const id = parseInt(btn.dataset.bookId, 10);
      const saved = Library.isSaved(id);
      btn.classList.toggle('active', saved);
      btn.innerHTML = saved ? '✅ Saved' : '➕ Save';
    });
    grid?.querySelectorAll('.bookmark-btn').forEach(btn => {
      const id = parseInt(btn.dataset.bookId, 10);
      const bm = Library.isBookmarked(id);
      btn.classList.toggle('active', bm);
      btn.innerHTML = bm ? '🔖 Marked' : '🏷️ Mark';
    });
  }

  return { render, syncActionButtons, handleSave, handleBookmark };
})();


/* ================================================================
   BOOK DETAIL MODAL
   ================================================================ */
window.openBookModal = function (bookId) {
  const book    = ALL_BOOKS.find(b => b.id === bookId);
  if (!book) return;
  const overlay = document.getElementById('book-modal-overlay');
  const content = document.getElementById('book-modal-content');
  if (!overlay || !content) return;

  const coverImgUrl = BOOK_COVER_IMAGES[book.id] || null;
  const coverGradient = getCoverGradient(book.cover);
  const saved      = Library.isSaved(book.id);
  const bookmarked = Library.isBookmarked(book.id);

  content.innerHTML = `
    <div class="book-modal-inner">
      <div class="book-modal-cover">
        <div class="book-modal-cover-bg" style="background:${coverGradient}"></div>
        ${coverImgUrl
          ? `<img
               class="book-modal-cover-img"
               src="${coverImgUrl}"
               alt="Cover of ${book.title}"
               loading="lazy"
               onerror="this.style.display='none';this.closest('.book-modal-cover').classList.add('no-img')"
             />`
          : ''}
        <span class="book-modal-cover-emoji ${coverImgUrl ? 'has-img' : ''}">${book.emoji}</span>
      </div>
      <div class="book-modal-info">
        <span class="book-modal-genre">${book.genre}</span>
        <h2 class="book-modal-title" id="book-modal-title">${book.title}</h2>
        <p class="book-modal-author">by ${book.author}</p>
        <div class="book-modal-rating">${renderStars(book.rating)} ${book.rating}/5 &nbsp;·&nbsp; <span style="color:var(--text-3)">${formatNumber(book.reviews)} reviews</span></div>
        <p class="book-modal-desc">${book.desc}</p>
        <div class="book-modal-meta">
          <div class="book-meta-item"><strong>${book.year}</strong>Published</div>
          <div class="book-meta-item"><strong>${book.pages.toLocaleString()}</strong>Pages</div>
          <div class="book-meta-item"><strong>${book.rating}</strong>Rating</div>
        </div>
        <div class="book-modal-actions">
          <button class="btn btn-primary modal-save-btn" data-book-id="${book.id}">
            ${saved ? '✅ Saved to Library' : '➕ Add to Library'}
          </button>
          <button class="btn btn-ghost modal-bk-btn" data-book-id="${book.id}">
            ${bookmarked ? '🔖 Bookmarked' : '🏷️ Bookmark'}
          </button>
        </div>
      </div>
    </div>
  `;

  /* Bind action buttons inside modal */
  content.querySelector('.modal-save-btn')?.addEventListener('click', e => {
    const btn = e.currentTarget;
    const id  = parseInt(btn.dataset.bookId, 10);
    BooksGrid.handleSave(id, btn);
    btn.innerHTML = Library.isSaved(id) ? '✅ Saved to Library' : '➕ Add to Library';
    BooksGrid.syncActionButtons();
  });
  content.querySelector('.modal-bk-btn')?.addEventListener('click', e => {
    const btn = e.currentTarget;
    const id  = parseInt(btn.dataset.bookId, 10);
    BooksGrid.handleBookmark(id, btn);
    btn.innerHTML = Library.isBookmarked(id) ? '🔖 Bookmarked' : '🏷️ Bookmark';
    BooksGrid.syncActionButtons();
  });

  overlay.classList.add('open');
  overlay.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';
};

(function initBookModal() {
  const overlay = document.getElementById('book-modal-overlay');
  const closeBtn = document.getElementById('book-modal-close');
  function closeModal() {
    overlay?.classList.remove('open');
    overlay?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  closeBtn?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
})();


/* ================================================================
   AUTH STATE LISTENER
   ================================================================ */
window.addEventListener('auth:changed', e => {
  const user = e.detail;
  if (user) {
    Dashboard?.show(user);
  } else {
    Dashboard?.hide();
  }
  BooksGrid.syncActionButtons();
});


/* ================================================================
   INITIAL RENDER
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  /* Render book grid */
  BooksGrid.render(false);

  /* Check existing session */
  const user = Auth.currentUser();
  if (user) {
    Dashboard.show(user);
  }

  /* CTA → scroll to browse */
  document.getElementById('hero-cta-browse')?.addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' });
  });

  /* Footer links */
  document.getElementById('footer-browse')?.addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' });
  });

  /* Gate signin/signup smooth scroll */
  document.getElementById('gate-signin')?.addEventListener('click', () => AuthModal.open('login'));
  document.getElementById('gate-signup')?.addEventListener('click', () => AuthModal.open('signup'));

  /* Keyboard shortcut: Ctrl+K → focus search */
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      document.getElementById('search-input')?.focus();
      document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  console.log('%c📚 Biblioverse loaded!', 'color:#a78bfa;font-size:1.2em;font-weight:bold');
  console.log('%cStack: HTML5 · CSS3 · JS ES6+ · Three.js · GSAP · LocalStorage', 'color:#6060a0');
});

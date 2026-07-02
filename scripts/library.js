/* ============================================================
   BIBLIOVERSE — LIBRARY (LocalStorage CRUD)
   Handles saved books, bookmarks, and dashboard rendering
   ============================================================ */
'use strict';

const Library = (() => {
  const LIBRARY_KEY   = 'bv_library';
  const BOOKMARKS_KEY = 'bv_bookmarks';

  /* ── Storage helpers ── */
  function getSaved() {
    try { return JSON.parse(localStorage.getItem(LIBRARY_KEY)) || []; }
    catch { return []; }
  }
  function getBookmarks() {
    try { return JSON.parse(localStorage.getItem(BOOKMARKS_KEY)) || []; }
    catch { return []; }
  }
  function saveSaved(arr)     { localStorage.setItem(LIBRARY_KEY,   JSON.stringify(arr)); }
  function saveBookmarks(arr) { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(arr)); }

  /* ── Save / Unsave ── */
  function addBook(id) {
    const saved = getSaved();
    if (!saved.includes(id)) { saved.push(id); saveSaved(saved); return true; }
    return false;
  }
  function removeBook(id) {
    const saved = getSaved().filter(i => i !== id);
    saveSaved(saved);
  }
  function isSaved(id) { return getSaved().includes(id); }

  /* ── Bookmark ── */
  function addBookmark(id) {
    const bm = getBookmarks();
    if (!bm.includes(id)) { bm.push(id); saveBookmarks(bm); return true; }
    return false;
  }
  function removeBookmark(id) {
    const bm = getBookmarks().filter(i => i !== id);
    saveBookmarks(bm);
  }
  function isBookmarked(id) { return getBookmarks().includes(id); }

  /* ── Counts ── */
  function savedCount()    { return getSaved().length; }
  function bookmarkCount() { return getBookmarks().length; }

  /* ── Get full book objects ── */
  function getSavedBooks()     { return getSaved().map(id => ALL_BOOKS.find(b => b.id === id)).filter(Boolean); }
  function getBookmarkedBooks(){ return getBookmarks().map(id => ALL_BOOKS.find(b => b.id === id)).filter(Boolean); }

  return {
    addBook, removeBook, isSaved, savedCount,
    addBookmark, removeBookmark, isBookmarked, bookmarkCount,
    getSavedBooks, getBookmarkedBooks,
  };
})();

window.Library = Library;


/* ============================================================
   DASHBOARD RENDERER
   ============================================================ */
const Dashboard = (() => {
  const authGate       = document.getElementById('auth-gate');
  const dashContent    = document.getElementById('dashboard-content');
  const savedGrid      = document.getElementById('saved-books-grid');
  const bookmarkedGrid = document.getElementById('bookmarked-books-grid');
  const savedCountBadge    = document.getElementById('saved-count');
  const bookmarkCountBadge = document.getElementById('bookmark-count');
  const savedEmpty    = document.getElementById('saved-empty');
  const bookmarkEmpty = document.getElementById('bookmark-empty');
  const userNameEl    = document.getElementById('user-name');
  const userStatsEl   = document.getElementById('user-stats-text');

  function show(user) {
    authGate.classList.add('hidden');
    dashContent.classList.remove('hidden');
    if (userNameEl) userNameEl.textContent = `Welcome back, ${user.name}! 📚`;
    refresh();
  }

  function hide() {
    authGate.classList.remove('hidden');
    dashContent.classList.add('hidden');
  }

  function refresh() {
    const savedBooks    = Library.getSavedBooks();
    const bookmarkedBks = Library.getBookmarkedBooks();

    /* Update badges */
    if (savedCountBadge)    savedCountBadge.textContent    = savedBooks.length;
    if (bookmarkCountBadge) bookmarkCountBadge.textContent = bookmarkedBks.length;

    /* Stats text */
    if (userStatsEl) {
      userStatsEl.textContent = `${savedBooks.length} book${savedBooks.length !== 1 ? 's' : ''} saved · ${bookmarkedBks.length} bookmarked`;
    }

    /* Render saved */
    renderGridInto(savedGrid, savedBooks, savedEmpty, 'saved');

    /* Render bookmarks */
    renderGridInto(bookmarkedGrid, bookmarkedBks, bookmarkEmpty, 'bookmarks');
  }

  function renderGridInto(grid, books, emptyEl, context) {
    if (!grid) return;
    grid.innerHTML = '';

    if (books.length === 0) {
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');

    books.forEach((book, idx) => {
      const card = buildBookCard(book, Library.isSaved(book.id), Library.isBookmarked(book.id));
      card.style.animationDelay = `${idx * 0.06}s`;
      card.classList.add('entering');
      grid.appendChild(card);
    });
  }

  /* ── Tab switching ── */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const tabId = btn.dataset.tab;
      document.getElementById(`tab-${tabId}-content`)?.classList.add('active');
    });
  });

  /* ── Logout ── */
  document.getElementById('btn-logout')?.addEventListener('click', () => {
    Auth.logout();
    hide();
    window.Toast.show('Signed out successfully. See you soon! 👋', 'info');
    window.dispatchEvent(new CustomEvent('auth:changed', { detail: null }));
  });

  return { show, hide, refresh };
})();

window.Dashboard = Dashboard;

/* ============================================================
   BIBLIOVERSE — BOOK DATA
   ============================================================ */
'use strict';

/* ── Open Library cover image by OLID / ISBN ── */
const BOOK_COVER_IMAGES = {
  1:  'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg',  // The Great Gatsby
  2:  'https://covers.openlibrary.org/b/isbn/9780061935466-L.jpg',  // To Kill a Mockingbird
  3:  'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg',  // 1984
  4:  'https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg',  // Pride and Prejudice
  5:  'https://covers.openlibrary.org/b/isbn/9780316769174-L.jpg',  // Catcher in the Rye
  6:  'https://covers.openlibrary.org/b/isbn/9780441013593-L.jpg',  // Dune
  7:  'https://covers.openlibrary.org/b/isbn/9780345391803-L.jpg',  // Hitchhiker's Guide
  8:  'https://covers.openlibrary.org/b/isbn/9780812550702-L.jpg',  // Ender's Game
  9:  'https://covers.openlibrary.org/b/isbn/9780441569595-L.jpg',  // Neuromancer
  10: 'https://covers.openlibrary.org/b/isbn/9780804139021-L.jpg',  // The Martian
  11: 'https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg',  // Gone Girl
  12: 'https://covers.openlibrary.org/b/isbn/9780307454546-L.jpg',  // Girl with Dragon Tattoo
  13: 'https://covers.openlibrary.org/b/isbn/9780425274866-L.jpg',  // Big Little Lies
  14: 'https://covers.openlibrary.org/b/isbn/9780340836682-L.jpg',  // In the Woods
  15: 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg',  // Sapiens
  16: 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg',  // Atomic Habits
  17: 'https://covers.openlibrary.org/b/isbn/9780399590528-L.jpg',  // Educated
  18: 'https://covers.openlibrary.org/b/isbn/9780385539302-L.jpg',  // The Body
  19: 'https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg',  // Name of the Wind
  20: 'https://covers.openlibrary.org/b/isbn/9780765326355-L.jpg',  // The Way of Kings
  21: 'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg',  // The Hobbit
  22: 'https://covers.openlibrary.org/b/isbn/9781416509615-L.jpg',  // A Wizard of Earthsea
  23: 'https://covers.openlibrary.org/b/isbn/9780393317558-L.jpg',  // Guns Germs and Steel
  24: 'https://covers.openlibrary.org/b/isbn/9781408839980-L.jpg',  // The Silk Roads
  25: 'https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg',  // Brief History of Time
  26: 'https://covers.openlibrary.org/b/isbn/9781476733500-L.jpg',  // The Gene
  27: 'https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg',  // Power of Now
  28: 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg',  // Deep Work
  29: 'https://covers.openlibrary.org/b/isbn/9780807014271-L.jpg',  // Man's Search for Meaning
  30: 'https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg',  // Think and Grow Rich
};

/* ── Fallback gradient covers ── */
const BOOK_COVERS = [
  'linear-gradient(135deg,#7c3aed,#a78bfa)',
  'linear-gradient(135deg,#0ea5e9,#38bdf8)',
  'linear-gradient(135deg,#f59e0b,#fcd34d)',
  'linear-gradient(135deg,#10b981,#34d399)',
  'linear-gradient(135deg,#f43f5e,#fb7185)',
  'linear-gradient(135deg,#8b5cf6,#ec4899)',
  'linear-gradient(135deg,#0891b2,#06b6d4)',
  'linear-gradient(135deg,#d97706,#f59e0b)',
  'linear-gradient(135deg,#059669,#10b981)',
  'linear-gradient(135deg,#dc2626,#f87171)',
  'linear-gradient(135deg,#7c3aed,#0ea5e9)',
  'linear-gradient(135deg,#f59e0b,#f43f5e)',
  'linear-gradient(135deg,#0ea5e9,#10b981)',
  'linear-gradient(135deg,#a78bfa,#f9a8d4)',
  'linear-gradient(135deg,#34d399,#60a5fa)',
  'linear-gradient(135deg,#fb923c,#f43f5e)',
  'linear-gradient(135deg,#818cf8,#a78bfa)',
  'linear-gradient(135deg,#2dd4bf,#0ea5e9)',
  'linear-gradient(135deg,#fbbf24,#34d399)',
  'linear-gradient(135deg,#e879f9,#818cf8)',
  'linear-gradient(135deg,#4ade80,#22d3ee)',
  'linear-gradient(135deg,#f97316,#eab308)',
  'linear-gradient(135deg,#c084fc,#f0abfc)',
  'linear-gradient(135deg,#67e8f9,#a5b4fc)',
];

const BOOK_EMOJIS = {
  'fiction':     '📚',
  'sci-fi':      '🚀',
  'mystery':     '🕵️',
  'non-fiction': '💡',
  'fantasy':     '🔮',
  'history':     '🏛️',
  'science':     '🧪',
  'self-help':   '🧘',
};

const ALL_BOOKS = [
  // ── Fiction ──
  { id:1,  title:'The Great Gatsby',              author:'F. Scott Fitzgerald',  genre:'fiction',     year:1925, pages:180,  rating:4.1, reviews:3200, emoji:'📖', cover:0,  desc:'A vivid portrait of the Jazz Age and the illusive American Dream through the eyes of narrator Nick Carraway in 1920s New York.' },
  { id:2,  title:'To Kill a Mockingbird',         author:'Harper Lee',           genre:'fiction',     year:1960, pages:281,  rating:4.4, reviews:5800, emoji:'⚖️', cover:1,  desc:'A timeless tale of racial injustice and moral growth in the American South, seen through the eyes of young Scout Finch.' },
  { id:3,  title:'1984',                          author:'George Orwell',        genre:'fiction',     year:1949, pages:328,  rating:4.7, reviews:8900, emoji:'👁️', cover:4,  desc:'A chilling dystopian novel exploring totalitarianism, surveillance, and the suppression of individual thought and truth.' },
  { id:4,  title:'Pride and Prejudice',           author:'Jane Austen',          genre:'fiction',     year:1813, pages:432,  rating:4.3, reviews:6700, emoji:'💌', cover:5,  desc:'A romantic comedy of manners following Elizabeth Bennet as she navigates society, family expectations, and the arrogant Mr. Darcy.' },
  { id:5,  title:'The Catcher in the Rye',        author:'J.D. Salinger',        genre:'fiction',     year:1951, pages:277,  rating:3.8, reviews:4200, emoji:'🎭', cover:6,  desc:'Told in the voice of rebellious teenager Holden Caulfield, this novel captures alienation, loss of innocence, and the phoniness of adult society.' },

  // ── Sci-Fi ──
  { id:6,  title:'Dune',                          author:'Frank Herbert',        genre:'sci-fi',      year:1965, pages:688,  rating:4.8, reviews:9100, emoji:'🏜️', cover:7,  desc:'An epic saga of politics, religion, and ecology on a desert planet — one of the greatest science fiction novels ever written.' },
  { id:7,  title:'The Hitchhiker\'s Guide',       author:'Douglas Adams',        genre:'sci-fi',      year:1979, pages:224,  rating:4.6, reviews:7500, emoji:'🌌', cover:8,  desc:'Moments before Earth is demolished to make way for a hyperspace bypass, Arthur Dent is whisked off into a mad cosmic adventure.' },
  { id:8,  title:'Ender\'s Game',                 author:'Orson Scott Card',     genre:'sci-fi',      year:1985, pages:324,  rating:4.5, reviews:7200, emoji:'🎮', cover:9,  desc:'A child prodigy is trained at Battle School to become humanity\'s greatest military commander against an alien threat.' },
  { id:9,  title:'Neuromancer',                   author:'William Gibson',       genre:'sci-fi',      year:1984, pages:271,  rating:4.0, reviews:3800, emoji:'💻', cover:10, desc:'The defining cyberpunk novel — a burnt-out hacker navigates a future world of megacorporations, artificial intelligence, and cyberspace.' },
  { id:10, title:'The Martian',                   author:'Andy Weir',            genre:'sci-fi',      year:2011, pages:369,  rating:4.7, reviews:8400, emoji:'🔴', cover:11, desc:'Stranded alone on Mars, astronaut Mark Watney must use his ingenuity and humor to survive until a rescue mission can arrive.' },

  // ── Mystery ──
  { id:11, title:'Gone Girl',                     author:'Gillian Flynn',        genre:'mystery',     year:2012, pages:422,  rating:4.1, reviews:6100, emoji:'🔪', cover:12, desc:'On their fifth wedding anniversary, Amy Dunne disappears — and all eyes turn to her charismatic husband Nick.' },
  { id:12, title:'The Girl with the Dragon Tattoo', author:'Stieg Larsson',     genre:'mystery',     year:2005, pages:672,  rating:4.3, reviews:7800, emoji:'🐉', cover:13, desc:'A disgraced journalist and a brilliant hacker join forces to investigate a decades-old family mystery and a web of corporate corruption.' },
  { id:13, title:'Big Little Lies',               author:'Liane Moriarty',      genre:'mystery',     year:2014, pages:460,  rating:4.2, reviews:5400, emoji:'🎭', cover:14, desc:'Three women\'s apparently perfect lives unravel to the point of murder in this darkly comedic tale set in a wealthy seaside community.' },
  { id:14, title:'In the Woods',                  author:'Tana French',         genre:'mystery',     year:2007, pages:429,  rating:4.0, reviews:3600, emoji:'🌲', cover:15, desc:'Dublin detective Rob Ryan, haunted by his own childhood disappearance, investigates the murder of a girl in the same woods where he lost his friends.' },

  // ── Non-Fiction ──
  { id:15, title:'Sapiens',                       author:'Yuval Noah Harari',    genre:'non-fiction', year:2011, pages:443,  rating:4.5, reviews:9500, emoji:'🦴', cover:16, desc:'A sweeping history of humankind from the Stone Age through the 21st century, examining how biology and history have defined us.' },
  { id:16, title:'Atomic Habits',                 author:'James Clear',          genre:'non-fiction', year:2018, pages:320,  rating:4.6, reviews:8700, emoji:'⚛️', cover:17, desc:'Proven strategies for forming good habits, breaking bad ones, and mastering the tiny behaviors that lead to remarkable results.' },
  { id:17, title:'Educated',                      author:'Tara Westover',        genre:'non-fiction', year:2018, pages:352,  rating:4.7, reviews:8200, emoji:'🎓', cover:18, desc:'A powerful memoir of a woman who grows up in a survivalist family in the mountains of Idaho and eventually earns a PhD from Cambridge.' },
  { id:18, title:'The Body',                      author:'Bill Bryson',          genre:'non-fiction', year:2019, pages:450,  rating:4.4, reviews:5600, emoji:'🧬', cover:19, desc:'A fascinating and funny tour of the human body, exploring the astonishing science of how it works and why it sometimes doesn\'t.' },

  // ── Fantasy ──
  { id:19, title:'The Name of the Wind',          author:'Patrick Rothfuss',     genre:'fantasy',     year:2007, pages:662,  rating:4.6, reviews:8100, emoji:'🎵', cover:20, desc:'The riveting first-person narrative of Kvothe, the most notorious wizard his world has ever seen, telling his own legend.' },
  { id:20, title:'The Way of Kings',              author:'Brandon Sanderson',    genre:'fantasy',     year:2010, pages:1007, rating:4.8, reviews:9300, emoji:'⚔️', cover:0,  desc:'An epic fantasy spanning a world torn apart by war, prophecy, and the mysterious phenomenon known as the Desolations.' },
  { id:21, title:'The Hobbit',                    author:'J.R.R. Tolkien',       genre:'fantasy',     year:1937, pages:310,  rating:4.6, reviews:9700, emoji:'💍', cover:1,  desc:'Bilbo Baggins, a comfort-loving hobbit, is swept into a grand quest to reclaim a mountain fortress from a mighty dragon.' },
  { id:22, title:'A Wizard of Earthsea',          author:'Ursula K. Le Guin',    genre:'fantasy',     year:1968, pages:197,  rating:4.3, reviews:4900, emoji:'🌊', cover:2,  desc:'A young boy with extraordinary gifts learns the true cost of power, shadow, and identity at a school of wizardry on an archipelago world.' },

  // ── History ──
  { id:23, title:'Guns, Germs, and Steel',        author:'Jared Diamond',        genre:'history',     year:1997, pages:498,  rating:4.2, reviews:5900, emoji:'⚙️', cover:3,  desc:'Why did some civilizations conquer others? Diamond answers this with environmental and geographical factors rather than racial ones.' },
  { id:24, title:'The Silk Roads',                author:'Peter Frankopan',      genre:'history',     year:2015, pages:645,  rating:4.3, reviews:4700, emoji:'🗺️', cover:4,  desc:'A bold new history of the world, told through the connections between East and West that have shaped civilizations for millennia.' },

  // ── Science ──
  { id:25, title:'A Brief History of Time',       author:'Stephen Hawking',      genre:'science',     year:1988, pages:212,  rating:4.4, reviews:7600, emoji:'🕳️', cover:5,  desc:'Hawking explores our understanding of the universe — from the Big Bang to black holes — in accessible, elegant language.' },
  { id:26, title:'The Gene',                      author:'Siddhartha Mukherjee', genre:'science',     year:2016, pages:608,  rating:4.5, reviews:5100, emoji:'🧬', cover:6,  desc:'An intimate history of the gene, from Gregor Mendel\'s peas to CRISPR, exploring how genetics shapes identity, culture, and destiny.' },

  // ── Self-Help ──
  { id:27, title:'The Power of Now',              author:'Eckhart Tolle',        genre:'self-help',   year:1997, pages:229,  rating:4.2, reviews:6300, emoji:'☯️', cover:7,  desc:'A guide to spiritual enlightenment that teaches the importance of living in the present moment to achieve peace and inner freedom.' },
  { id:28, title:'Deep Work',                     author:'Cal Newport',          genre:'self-help',   year:2016, pages:296,  rating:4.5, reviews:7100, emoji:'🎯', cover:8,  desc:'Rules for focused success in a distracted world — why deep, concentrated work is rare and how to cultivate it for a competitive edge.' },
  { id:29, title:'Man\'s Search for Meaning',     author:'Viktor E. Frankl',     genre:'self-help',   year:1946, pages:165,  rating:4.7, reviews:8800, emoji:'⭐', cover:9,  desc:'A psychiatrist and Holocaust survivor\'s account of how he found meaning in suffering — and how this can be the basis of mental health.' },
  { id:30, title:'Think and Grow Rich',           author:'Napoleon Hill',        genre:'self-help',   year:1937, pages:233,  rating:4.1, reviews:5500, emoji:'💰', cover:10, desc:'One of the best-selling self-help books of all time, outlining thirteen principles of personal achievement and wealth creation.' },
];

/* ── Utility: get cover gradient by index ── */
function getCoverGradient(idx) {
  return BOOK_COVERS[idx % BOOK_COVERS.length];
}

/* ── Search and filter ── */
function filterBooks(books, query, genre) {
  const q = query.toLowerCase().trim();
  return books.filter(book => {
    const matchesGenre = genre === 'all' || book.genre === genre;
    const matchesQuery = !q
      || book.title.toLowerCase().includes(q)
      || book.author.toLowerCase().includes(q)
      || book.genre.toLowerCase().includes(q);
    return matchesGenre && matchesQuery;
  });
}

/* ── Render star rating ── */
function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

/* ── Format number (1000 → 1k) ── */
function formatNumber(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return n.toString();
}

/* ── Build a single book card element ── */
function buildBookCard(book, isSaved, isBookmarked) {
  const card = document.createElement('div');
  card.className = 'book-card';
  card.dataset.bookId = book.id;
  card.dataset.genre  = book.genre;

  const coverGradient = getCoverGradient(book.cover);
  const coverImgUrl   = BOOK_COVER_IMAGES[book.id] || null;

  card.innerHTML = `
    <div class="book-cover">
      <div class="book-cover-gradient" style="background:${coverGradient}"></div>
      <div class="book-cover-pattern"></div>
      ${coverImgUrl
        ? `<img
             class="book-cover-img"
             src="${coverImgUrl}"
             alt="Cover of ${book.title}"
             loading="lazy"
             onerror="this.style.display='none';this.closest('.book-cover').classList.add('no-img')"
           />`
        : ''}
      <span class="book-cover-emoji ${coverImgUrl ? 'has-img' : ''}">${book.emoji}</span>
      <span class="book-genre-tag">${book.genre}</span>
    </div>
    <div class="book-info">
      <div class="book-title" title="${book.title}">${book.title}</div>
      <div class="book-author">${book.author}</div>
      <div class="book-rating">
        <span>${renderStars(book.rating)}</span>
        <span class="count">(${formatNumber(book.reviews)})</span>
      </div>
      <div class="book-actions">
        <button class="book-action-btn save-btn ${isSaved ? 'active' : ''}"
          data-book-id="${book.id}" aria-label="${isSaved ? 'Remove from library' : 'Add to library'}"
          title="${isSaved ? 'Remove from library' : 'Add to library'}">
          ${isSaved ? '✅' : '➕'} ${isSaved ? 'Saved' : 'Save'}
        </button>
        <button class="book-action-btn bookmark-btn ${isBookmarked ? 'active' : ''}"
          data-book-id="${book.id}" aria-label="${isBookmarked ? 'Remove bookmark' : 'Bookmark'}"
          title="${isBookmarked ? 'Remove bookmark' : 'Bookmark'}">
          ${isBookmarked ? '🔖' : '🏷️'} ${isBookmarked ? 'Marked' : 'Mark'}
        </button>
      </div>
    </div>
  `;

  /* 3D tilt on mouse move */
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });

  /* Open detail modal on cover/title click */
  card.addEventListener('click', e => {
    if (e.target.closest('.book-action-btn')) return;
    window.openBookModal(book.id);
  });

  return card;
}

var currentCategory = 'all';
var currentTag = 'all';

document.addEventListener('DOMContentLoaded', function() {
  initTheme();
  initNavigation();
  initPostPage();
  initHomePage();
  initCategoriesPage();
  initSearch();
  initBackToTop();
  initOwnerGate();
  initReadingProgress();
});

// ===== Dark Mode Toggle =====
function initTheme() {
  var saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  // Render toggle buttons
  var containers = document.querySelectorAll('.theme-toggle-container');
  containers.forEach(function(container) {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var systemDark = !saved && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var showingDark = isDark || systemDark;

    container.innerHTML =
      '<button class="theme-toggle" onclick="toggleTheme()" aria-label="切换暗色模式">' +
        '<span class="material-symbols-outlined" style="font-size:20px">' +
          (showingDark ? 'light_mode' : 'dark_mode') +
        '</span>' +
      '</button>';
  });
}

function toggleTheme() {
  var current = document.documentElement.getAttribute('data-theme');
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Determine if currently showing dark
  var isDark = current === 'dark' || (!current && systemDark);

  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }

  // Re-render toggle icons
  var containers = document.querySelectorAll('.theme-toggle-container');
  var newDark = document.documentElement.getAttribute('data-theme') === 'dark';
  containers.forEach(function(container) {
    var icon = container.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = newDark ? 'light_mode' : 'dark_mode';
  });
}

function initNavigation() {
  var searchToggle = document.getElementById('searchToggle');
  var searchBar = document.getElementById('searchBar');
  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', function() {
      searchBar.classList.toggle('hidden');
      if (!searchBar.classList.contains('hidden')) {
        var input = document.getElementById('searchInput');
        if (input) input.focus();
      }
    });
  }

  var mobileMenuToggle = document.getElementById('mobileMenuToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
    });
  }
}

function initPostPage() {
  var articleContainer = document.getElementById('postContent');
  if (!articleContainer) return;

  var params = new URLSearchParams(window.location.search);
  var postId = params.get('id') || '1';

  // Try pre-rendered post first (for SEO — content is in the HTML)
  var preRendered = document.getElementById('post-' + postId);
  if (preRendered) {
    document.querySelectorAll('.post-instance').forEach(function(el) {
      el.style.display = el.id === 'post-' + postId ? 'flex' : 'none';
    });
    var dynamicFallback = document.getElementById('post-dynamic');
    if (dynamicFallback) dynamicFallback.classList.add('hidden');

    var title = preRendered.querySelector('h1');
    if (title) document.title = title.textContent + ' - The Silent Curator';

    var post = getPostById(postId);
    if (post) renderRelatedPostsFor(post);
    return;
  }

  // Dynamic fallback for user-created posts from localStorage
  var dynamicEl = document.getElementById('post-dynamic');
  if (!dynamicEl) return;

  document.querySelectorAll('.post-instance').forEach(function(el) {
    el.style.display = 'none';
  });
  dynamicEl.classList.remove('hidden');

  var post = getPostById(postId);
  if (!post) {
    try {
      var userPosts = JSON.parse(localStorage.getItem('userBlogPosts') || '[]');
      post = userPosts.find(function(p) { return p.id === postId; }) || null;
    } catch(e) {}
  }

  if (!post) {
    articleContainer.innerHTML =
      '<div class="text-center py-32">' +
        '<h1 class="font-headline text-4xl mb-8">文章未找到</h1>' +
        '<p class="font-body text-on-surface-variant mb-8">您访问的文章不存在或已被移除。</p>' +
        '<a href="index.html" class="inline-block px-8 py-4 bg-primary text-on-primary font-label text-sm tracking-widest hover:opacity-90 transition-opacity">返回首页</a>' +
      '</div>';
    return;
  }

  document.title = post.title + ' - The Silent Curator';

  var categoryEl = dynamicEl.querySelector('[data-field="category"]');
  if (categoryEl) categoryEl.textContent = post.category;

  var titleEl = dynamicEl.querySelector('[data-field="title"]');
  if (titleEl) titleEl.textContent = post.title;

  var authorEl = dynamicEl.querySelector('[data-field="author"]');
  if (authorEl) authorEl.textContent = '作者：' + post.author;

  var dateEl = dynamicEl.querySelector('[data-field="date"]');
  if (dateEl) dateEl.textContent = post.date;

  var readTimeEl = dynamicEl.querySelector('[data-field="readTime"]');
  if (readTimeEl) readTimeEl.textContent = post.readTime;

  var imageEl = dynamicEl.querySelector('[data-field="image"]');
  if (imageEl) imageEl.src = post.image;

  var bodyEl = dynamicEl.querySelector('[data-field="body"]');
  if (bodyEl) bodyEl.innerHTML = post.content;

  var tagsEl = dynamicEl.querySelector('[data-field="tags"]');
  if (tagsEl) {
    tagsEl.innerHTML = '';
    post.tags.forEach(function(tag) {
      tagsEl.innerHTML += '<a class="px-4 py-1.5 rounded-full bg-surface-container-low text-xs font-label tracking-wide hover:bg-surface-container-high transition-colors" href="categories.html?tag=' + encodeURIComponent(tag) + '">' + tag + '</a>';
    });
  }

  renderRelatedPostsFor(post);
}

function renderRelatedPostsFor(post) {
  var relatedEl = document.getElementById('relatedPosts');
  if (!relatedEl) return;
  var related = BLOG_POSTS.filter(function(p) {
    return p.id !== post.id && (p.category === post.category || p.tags.some(function(t) { return post.tags.indexOf(t) !== -1; }));
  }).slice(0, 2);
  renderRelatedPosts(relatedEl, related);
}

function renderRelatedPosts(container, posts) {
  container.innerHTML = '';
  // Hide the whole section when nothing is related (e.g. the only post in its category)
  var section = container.closest('section');
  if (section) section.classList.toggle('hidden', posts.length === 0);
  posts.forEach(function(post) {
    container.innerHTML +=
      '<a href="post.html?id=' + post.id + '" class="rounded-2xl border border-outline-variant bg-surface-container-low/60 p-7 hover:bg-surface-container-low transition-colors duration-300 group">' +
        '<div class="inline-block mb-3 px-3 py-1 rounded-full bg-surface text-on-surface-variant font-label text-xs tracking-wide">' + post.category + '</div>' +
        '<h3 class="font-headline text-xl mb-4 group-hover:translate-x-1 transition-transform duration-300">' + post.title + '</h3>' +
        '<p class="font-body text-sm text-on-surface-variant mb-4 line-clamp-2">' + post.excerpt + '</p>' +
        '<span class="font-label text-xs text-primary">' + post.readTime + '</span>' +
      '</a>';
  });
}

function initHomePage() {
  var articleList = document.getElementById('articleList');
  if (!articleList) return;
  // Articles are pre-rendered in the HTML for SEO.
  // No dynamic loading needed.
}

function initCategoriesPage() {
  var articleList = document.getElementById('filteredArticleList');
  if (!articleList) return;

  updateCategoryStats();
  renderFilteredArticles();

  var params = new URLSearchParams(window.location.search);
  var catParam = params.get('cat');
  var tagParam = params.get('tag');

  if (catParam) {
    currentCategory = catParam;
    var catCards = document.querySelectorAll('.category-card');
    catCards.forEach(function(c) {
      c.classList.remove('active', 'bg-surface-container-lowest');
      if (c.dataset.category === catParam) c.classList.add('active', 'bg-surface-container-lowest');
    });
  }

  if (tagParam) {
    currentTag = tagParam;
    var tagBtns = document.querySelectorAll('.tag-btn');
    tagBtns.forEach(function(b) {
      b.classList.remove('tag-active');
      if (b.dataset.tag === tagParam) b.classList.add('tag-active');
    });
  }

  renderFilteredArticles();

  var categoryCards = document.querySelectorAll('.category-card');
  categoryCards.forEach(function(card) {
    card.addEventListener('click', function(e) {
      e.preventDefault();
      categoryCards.forEach(function(c) { c.classList.remove('active', 'bg-surface-container-lowest'); });
      card.classList.add('active', 'bg-surface-container-lowest');
      currentCategory = card.dataset.category;
      renderFilteredArticles();
    });
  });

  var tagBtns = document.querySelectorAll('.tag-btn');
  tagBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      tagBtns.forEach(function(b) { b.classList.remove('tag-active'); });
      btn.classList.add('tag-active');
      currentTag = btn.dataset.tag;
      renderFilteredArticles();
    });
  });
}

function updateCategoryStats() {
  var stats = getCategoryStats();
  var total = BLOG_POSTS.length;
  var catCards = document.querySelectorAll('.category-card');
  catCards.forEach(function(card) {
    var cat = card.dataset.category;
    var countEl = card.querySelector('.font-label.text-xs.text-primary');
    if (countEl) {
      var count = cat === 'all' ? total : (stats[cat] || 0);
      countEl.textContent = count + ' 篇文章';
    }
  });
}

function renderFilteredArticles() {
  var articleList = document.getElementById('filteredArticleList');
  if (!articleList) return;

  var posts = BLOG_POSTS;

  if (currentCategory !== 'all') {
    posts = posts.filter(function(p) { return p.category === currentCategory; });
  }
  if (currentTag !== 'all') {
    posts = posts.filter(function(p) { return p.tags.indexOf(currentTag) !== -1; });
  }

  articleList.innerHTML = '';

  if (posts.length === 0) {
    articleList.innerHTML =
      '<div class="text-center py-16">' +
        '<p class="font-body text-on-surface-variant text-lg">暂无符合条件的文章</p>' +
        '<button class="mt-6 px-6 py-3 bg-primary text-on-primary font-label text-sm tracking-widest hover:opacity-90 transition-opacity" onclick="resetFilters()">重置筛选</button>' +
      '</div>';
    return;
  }

  posts.forEach(function(post) {
    var article = document.createElement('a');
    article.href = 'post.html?id=' + post.id;
    article.className = 'group block';
    article.innerHTML =
      '<article class="flex flex-col md:flex-row gap-8">' +
        '<div class="md:w-1/3 gallery-img-wrap aspect-[4/3]">' +
          '<img src="' + post.image + '" alt="' + post.title + '" class="w-full h-full object-cover">' +
        '</div>' +
        '<div class="md:w-2/3">' +
          '<div class="inline-block mb-3 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label text-xs tracking-wide">' + post.category + '</div>' +
          '<h3 class="font-headline text-2xl mb-4 group-hover:translate-x-1 transition-transform duration-300">' + post.title + '</h3>' +
          '<p class="font-body text-base text-on-surface-variant mb-6 leading-relaxed">' + post.excerpt + '</p>' +
          '<div class="flex items-center gap-4 text-on-surface-variant font-label text-sm tracking-tight opacity-70">' +
            '<span>' + post.date + '</span>' +
            '<span>\u2022</span>' +
            '<span>' + post.readTime + '</span>' +
          '</div>' +
        '</div>' +
      '</article>';
    articleList.appendChild(article);
  });
}

function resetFilters() {
  currentCategory = 'all';
  currentTag = 'all';
  var catCards = document.querySelectorAll('.category-card');
  catCards.forEach(function(c) {
    c.classList.remove('active', 'bg-surface-container-lowest');
    if (c.dataset.category === 'all') c.classList.add('active', 'bg-surface-container-lowest');
  });
  var tagBtns = document.querySelectorAll('.tag-btn');
  tagBtns.forEach(function(b) {
    b.classList.remove('tag-active');
    if (b.dataset.tag === 'all') b.classList.add('tag-active');
  });
  renderFilteredArticles();
}

function initSearch() {
  var searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  var searchResults = document.getElementById('searchResults');

  searchInput.addEventListener('input', function(e) {
    var query = e.target.value.trim();
    if (!searchResults) return;

    if (!query) {
      searchResults.classList.add('hidden');
      searchResults.innerHTML = '';
      return;
    }

    var results = searchPosts(query);
    searchResults.classList.remove('hidden');
    searchResults.innerHTML = '';

    if (results.length === 0) {
      searchResults.innerHTML = '<p class="font-body text-on-surface-variant py-4">未找到相关文章</p>';
      return;
    }

    searchResults.innerHTML = '<p class="font-label text-xs text-on-surface-variant mb-4 uppercase tracking-widest">找到 ' + results.length + ' 篇文章</p>';

    results.forEach(function(post) {
      searchResults.innerHTML +=
        '<a href="post.html?id=' + post.id + '" class="block py-3.5 px-4 rounded-xl hover:bg-surface-container-low transition-colors">' +
          '<div class="inline-block mb-2 px-3 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label text-xs tracking-wide">' + post.category + '</div>' +
          '<h4 class="font-headline text-lg mb-1">' + post.title + '</h4>' +
          '<p class="font-body text-sm text-on-surface-variant">' + post.excerpt.substring(0, 80) + '...</p>' +
        '</a>';
    });
  });

  document.addEventListener('click', function(e) {
    if (searchResults && !searchResults.contains(e.target) && e.target !== searchInput) {
      searchResults.classList.add('hidden');
    }
  });
}

function initBackToTop() {
  var button = document.createElement('button');
  button.innerHTML = '<span class="material-symbols-outlined">arrow_upward</span>';
  button.className = 'fixed bottom-8 right-8 w-11 h-11 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center hover:opacity-85 transition-opacity hidden z-50';
  button.setAttribute('aria-label', '返回顶部');
  button.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(button);

  var ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        if (window.scrollY > 300) {
          button.classList.remove('hidden');
        } else {
          button.classList.add('hidden');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ===== Owner Entrance =====
// Passcode check for the editor / manager. Stored as SHA-256 of (salt + password) —
// never put the plain password here. Courtesy lock only: it runs in the visitor's browser.
var OWNER_ACCESS = { salt: 'the-silent-curator', hash: '16530c7fe2d09329dbbebf25224bd5f92baf02f05c15cdd0a4d654e80824eb7a' };

function initOwnerGate() {
  // Set by the inline <head> script of admin.html / manage.html when this tab is not unlocked
  if (document.documentElement.classList.contains('owner-locked')) openOwnerGate(true);

  var entry = document.getElementById('ownerEntry');
  if (entry) {
    entry.addEventListener('click', function() { openOwnerGate(false); });
  }

  var lock = document.getElementById('ownerLock');
  if (lock) {
    lock.addEventListener('click', function() {
      sessionStorage.removeItem('ownerOk');
      window.location.href = 'index.html';
    });
  }
}

function ownerPasswordHash(password) {
  var data = new TextEncoder().encode(OWNER_ACCESS.salt + password);
  return crypto.subtle.digest('SHA-256', data).then(function(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function(b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('');
  });
}

function openOwnerGate(required) {
  var existing = document.getElementById('ownerGate');
  if (existing) {
    document.getElementById('ownerGateInput').focus();
    return;
  }

  document.body.insertAdjacentHTML('beforeend',
    '<div id="ownerGate" role="dialog" aria-modal="true" aria-label="管理密码" class="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-surface/70 backdrop-blur-[20px]">' +
      '<form id="ownerGateForm" class="w-full max-w-sm rounded-2xl border border-outline-variant bg-surface-container-lowest p-8 md:p-9 shadow-xl">' +
        '<span class="material-symbols-outlined text-primary text-2xl mb-6">lock</span>' +
        '<h2 class="font-headline text-2xl mb-3 text-on-surface">主人入口</h2>' +
        '<p class="font-body text-sm text-on-surface-variant mb-8">请输入管理密码</p>' +
        '<input type="password" id="ownerGateInput" autocomplete="current-password" placeholder="管理密码" class="w-full rounded-xl bg-surface-container-low border border-outline-variant focus:outline-none focus:border-on-surface px-4 py-3 font-body text-sm text-on-surface placeholder:text-on-surface-variant/60">' +
        '<p id="ownerGateError" class="font-body text-sm text-error mt-3 hidden">密码不对，再试一次</p>' +
        '<div class="flex items-center justify-between mt-8">' +
          '<button type="button" id="ownerGateCancel" class="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors">返回</button>' +
          '<button type="submit" class="px-7 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm font-medium hover:opacity-85 transition-opacity">进入</button>' +
        '</div>' +
      '</form>' +
    '</div>');
  var gate = document.getElementById('ownerGate');
  var form = document.getElementById('ownerGateForm');
  var input = document.getElementById('ownerGateInput');
  var error = document.getElementById('ownerGateError');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    ownerPasswordHash(input.value).then(function(hash) {
      if (hash !== OWNER_ACCESS.hash) {
        input.value = '';
        input.focus();
        error.textContent = '密码不对，再试一次';
        error.classList.remove('hidden');
        return;
      }
      try { sessionStorage.setItem('ownerOk', '1'); } catch(e2) {}
      if (required) {
        document.documentElement.classList.remove('owner-locked');
        gate.remove();
      } else {
        window.location.href = 'admin.html';
      }
    }).catch(function() {
      error.textContent = '当前浏览器无法验证密码';
      error.classList.remove('hidden');
    });
  });

  var onKey = function(e) { if (e.key === 'Escape') closeGate(); };
  var closeGate = function() {
    gate.remove();
    document.removeEventListener('keydown', onKey);
  };

  document.getElementById('ownerGateCancel').addEventListener('click', function() {
    if (required) window.location.href = 'index.html';
    else closeGate();
  });

  // An optional gate can be dismissed; a required one can only be answered or left
  if (!required) {
    gate.addEventListener('click', function(e) { if (e.target === gate) closeGate(); });
    document.addEventListener('keydown', onKey);
  }

  input.focus();
}
function initReadingProgress() {
  var bar = document.getElementById('readProgress');
  if (!bar) return;
  window.addEventListener('scroll', function() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

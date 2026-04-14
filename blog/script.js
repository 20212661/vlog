var currentCategory = 'all';
var currentTag = 'all';
var loadedCount = 0;
var PAGE_SIZE = 3;

document.addEventListener('DOMContentLoaded', function() {
  initTheme();
  initNavigation();
  initPostPage();
  initHomePage();
  initCategoriesPage();
  initSearch();
  initBackToTop();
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
  var post = getPostById(postId);

  // Fallback: search localStorage user posts directly if not found in BLOG_POSTS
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

  var categoryEl = articleContainer.querySelector('[data-field="category"]');
  if (categoryEl) categoryEl.textContent = post.category;

  var titleEl = articleContainer.querySelector('[data-field="title"]');
  if (titleEl) titleEl.textContent = post.title;

  var authorEl = articleContainer.querySelector('[data-field="author"]');
  if (authorEl) authorEl.textContent = '作者：' + post.author;

  var dateEl = articleContainer.querySelector('[data-field="date"]');
  if (dateEl) dateEl.textContent = post.date;

  var readTimeEl = articleContainer.querySelector('[data-field="readTime"]');
  if (readTimeEl) readTimeEl.textContent = post.readTime;

  var imageEl = articleContainer.querySelector('[data-field="image"]');
  if (imageEl) imageEl.src = post.image;

  var bodyEl = articleContainer.querySelector('[data-field="body"]');
  if (bodyEl) bodyEl.innerHTML = post.content;

  var tagsEl = articleContainer.querySelector('[data-field="tags"]');
  if (tagsEl) {
    tagsEl.innerHTML = '';
    post.tags.forEach(function(tag) {
      tagsEl.innerHTML += '<a class="px-4 py-2 bg-surface-container-low text-xs font-label uppercase tracking-widest hover:bg-surface-container-high transition-colors" href="categories.html?tag=' + encodeURIComponent(tag) + '">' + tag + '</a>';
    });
  }

  var relatedEl = document.getElementById('relatedPosts');
  if (relatedEl) {
    var related = BLOG_POSTS.filter(function(p) {
      return p.id !== post.id && (p.category === post.category || p.tags.some(function(t) { return post.tags.indexOf(t) !== -1; }));
    }).slice(0, 2);
    renderRelatedPosts(relatedEl, related);
  }
}

function renderRelatedPosts(container, posts) {
  container.innerHTML = '';
  posts.forEach(function(post) {
    container.innerHTML +=
      '<a href="post.html?id=' + post.id + '" class="bg-surface-container-low p-8 hover:bg-surface-container-lowest transition-colors duration-300 group">' +
        '<div class="inline-block mb-4 px-3 py-1 bg-surface text-on-surface-variant font-label text-xs tracking-[0.2em] uppercase">' + post.category + '</div>' +
        '<h3 class="font-headline text-xl mb-4 group-hover:translate-x-1 transition-transform duration-300">' + post.title + '</h3>' +
        '<p class="font-body text-sm text-on-surface-variant mb-4 line-clamp-2">' + post.excerpt + '</p>' +
        '<span class="font-label text-xs text-primary">' + post.readTime + '</span>' +
      '</a>';
  });
}

function initHomePage() {
  var articleList = document.getElementById('articleList');
  if (!articleList) return;

  loadedCount = 0;
  articleList.innerHTML = '';
  loadMoreArticles();

  var loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
      loadMoreArticles();
    });
  }
}

function loadMoreArticles() {
  var articleList = document.getElementById('articleList');
  if (!articleList) return;

  var remaining = BLOG_POSTS.slice(loadedCount, loadedCount + PAGE_SIZE);

  if (remaining.length === 0) {
    var btn = document.getElementById('loadMoreBtn');
    if (btn) {
      btn.textContent = '没有更多文章了';
      btn.disabled = true;
      btn.classList.add('opacity-50', 'cursor-not-allowed');
    }
    return;
  }

  remaining.forEach(function(post) {
    var article = document.createElement('a');
    article.href = 'post.html?id=' + post.id;
    article.className = 'group block';
    article.innerHTML =
      '<article class="flex flex-col md:flex-row gap-8">' +
        '<div class="md:w-1/3 bg-surface-container-low aspect-[4/3] overflow-hidden">' +
          '<img src="' + post.image + '" alt="' + post.title + '" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500">' +
        '</div>' +
        '<div class="md:w-2/3">' +
          '<div class="inline-block mb-4 px-3 py-1 bg-surface-container-low text-on-surface-variant font-label text-xs tracking-[0.2em] uppercase">' + post.category + '</div>' +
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

  loadedCount += remaining.length;

  var btn = document.getElementById('loadMoreBtn');
  if (btn && loadedCount >= BLOG_POSTS.length) {
    btn.textContent = '没有更多文章了';
    btn.disabled = true;
    btn.classList.add('opacity-50', 'cursor-not-allowed');
  }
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
        '<div class="md:w-1/3 bg-surface-container-low aspect-[4/3] overflow-hidden">' +
          '<img src="' + post.image + '" alt="' + post.title + '" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500">' +
        '</div>' +
        '<div class="md:w-2/3">' +
          '<div class="inline-block mb-4 px-3 py-1 bg-surface-container-low text-on-surface-variant font-label text-xs tracking-[0.2em] uppercase">' + post.category + '</div>' +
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
        '<a href="post.html?id=' + post.id + '" class="block py-4 hover:bg-surface-container-low transition-colors px-2">' +
          '<div class="inline-block mb-2 px-3 py-1 bg-surface-container-low text-on-surface-variant font-label text-xs tracking-[0.2em] uppercase">' + post.category + '</div>' +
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
  button.className = 'fixed bottom-8 right-8 p-3 bg-primary text-on-primary hover:opacity-90 transition-opacity hidden z-50';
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
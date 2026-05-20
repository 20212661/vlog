var BLOG_POSTS = [
  {
    id: '1',
    title: '极简主义架构：构建可维护的前端系统',
    category: '技术思考',
    tags: ['架构', '前端', '极简主义'],
    date: '2024年10月24日',
    readTime: '15 分钟阅读',
    author: '陈默',
    image: 'https://picsum.photos/seed/architecture2024/1600/900',
    excerpt: '在复杂的前端生态中，如何保持代码的简洁性和可维护性？本文探讨如何将极简主义哲学应用于架构设计，构建既强大又优雅的系统。',
    content: '<p class="font-body text-xl leading-relaxed mb-8 first-letter:text-7xl first-letter:font-headline first-letter:mr-3 first-letter:float-left first-letter:text-on-background">在复杂的前端生态中，如何保持代码的简洁性和可维护性？这是每个开发者都会面临的问题。当项目规模逐渐扩大，依赖越来越多，代码库往往会变得臃肿而难以维护。本文将探讨如何将极简主义哲学应用于架构设计，构建既强大又优雅的前端系统。</p><h2>极简主义的核心原则</h2><p>极简主义不仅仅是视觉上的简约，更是一种设计哲学。在软件架构中，极简主义意味着：</p><ul class="space-y-2 mb-8 pl-6 list-disc"><li>去除不必要的复杂性，只保留核心功能</li><li>清晰的职责划分，每个模块只做一件事</li><li>一致的设计模式，降低认知负担</li><li>足够的灵活性，支持未来的扩展需求</li></ul><blockquote>"完美不是无法再添加什么，而是无法再去除什么。"<br>—— 安托万·德·圣埃克苏佩里</blockquote><h3>前端架构的常见问题</h3><p>在实际项目中，我们经常会遇到以下架构问题：</p><p>过度设计是最常见的问题之一。很多团队在项目初期就引入了大量复杂的概念和工具，试图解决可能永远不会出现的问题，结果反而增加了开发成本和维护难度。</p><p>另一个问题是缺乏清晰的边界。组件之间耦合度过高，状态管理混乱，导致修改一个功能会影响到其他不相关的部分，bug变得难以定位和修复。</p><h3>构建极简架构的实践方法</h3><p>基于多年的实践经验，我总结了以下几个构建可维护前端架构的核心方法：</p><h3>1. 分层架构设计</h3><p>将应用分为清晰的层次，每层只负责特定的职责：</p><ul class="space-y-2 mb-6 pl-6 list-disc"><li><strong>展示层：</strong>负责UI渲染和用户交互，组件应该尽可能纯粹</li><li><strong>业务逻辑层：</strong>处理核心业务规则，与UI框架解耦</li><li><strong>数据访问层：</strong>负责与后端API通信，处理数据转换和缓存</li><li><strong>基础设施层：</strong>提供通用工具和第三方服务集成</li></ul><h3>2. 组件设计原则</h3><p>组件设计应该遵循单一职责原则，保持组件的小巧和专注。一个理想的组件应该只做一件事，并且把这件事做好。</p><p>同时，要注意组件的边界设计，明确组件的输入输出，避免隐式依赖。使用TypeScript可以帮助我们明确组件的接口定义，提升代码的可维护性。</p><h3>3. 状态管理的简化</h3><p>状态管理是前端架构中最容易复杂化的部分。很多项目在一开始就引入了Redux等复杂的状态管理库，但实际上大部分应用并不需要这么复杂的方案。</p><p>现代React的Context API和useReducer已经能够满足大部分场景的需求。我们应该根据项目的实际需求选择合适的状态管理方案，而不是盲目跟风。</p><blockquote>"代码是给人读的，只是偶尔会被机器执行。"<br>—— Harold Abelson</blockquote><h3>总结</h3><p>构建可维护的前端架构并没有银弹，核心在于保持简单。通过清晰的分层设计、合理的组件划分和简化的状态管理，我们可以构建出既灵活又易于维护的前端系统。</p><p>记住，架构设计的目标是支持业务发展，而不是追求技术的酷炫。最好的架构就是能够用最少的复杂度满足当前的业务需求，同时为未来的扩展保留足够的灵活性。</p>'
  },
  {
    id: '2',
    title: '设计系统的未来：从组件库到设计语言',
    category: '设计系统',
    tags: ['设计系统'],
    date: '2024年10月18日',
    readTime: '12 分钟阅读',
    author: '陈默',
    image: 'https://picsum.photos/seed/design2024/1600/900',
    excerpt: '设计系统不仅仅是组件的集合，更是一套完整的设计语言。本文探讨如何构建真正具有扩展性和生命力的设计系统。',
    content: '<p class="font-body text-xl leading-relaxed mb-8 first-letter:text-7xl first-letter:font-headline first-letter:mr-3 first-letter:float-left first-letter:text-on-background">设计系统是现代产品开发中不可或缺的基础设施。然而，许多团队在设计系统的建设过程中陷入了"组件库"的陷阱，忽略了设计语言这一更深层次的概念。本文将从设计系统的演进历程出发，探讨如何构建真正具有生命力的设计系统。</p><h2>组件库与设计语言的区别</h2><p>组件库是设计系统的表层实现，它提供了一组可复用的UI组件，如按钮、输入框、卡片等。而设计语言则是更深层次的东西，它定义了产品的视觉风格、交互模式和设计原则。</p><p>一个成熟的设计系统应该包含以下几个层次：</p><ul class="space-y-2 mb-8 pl-6 list-disc"><li><strong>设计原则：</strong>指导所有设计决策的核心理念</li><li><strong>设计令牌：</strong>颜色、字体、间距、阴影等基础变量</li><li><strong>组件模式：</strong>可复用的UI组件及其交互规范</li><li><strong>布局系统：</strong>页面级别的布局规则和网格系统</li><li><strong>内容指南：</strong>文案风格、语调和信息架构规范</li></ul><blockquote>"设计系统不是项目，而是产品。它需要持续的投入和迭代。"<br>—— Nathan Curtis</blockquote><h3>从原子设计到系统思维</h3><p>Brad Frost提出的原子设计理论为组件库的组织提供了清晰的框架。然而，在实际应用中，我们需要超越原子设计的范畴，建立系统性的设计思维。</p><p>系统思维意味着我们要关注组件之间的关系和组合方式，而不仅仅是单个组件的设计。一个好的设计系统应该能够支持各种复杂的业务场景，同时保持视觉和交互的一致性。</p><h3>设计令牌的力量</h3><p>设计令牌是设计系统的基石。通过将设计决策抽象为可命名的变量，我们可以实现设计的一致性和可维护性。</p><p>现代设计令牌系统通常包含多个层级：全局令牌、别名令牌和组件令牌。这种分层架构使得设计系统既具有全局一致性，又能灵活应对不同场景的需求。</p><h3>构建可演进的架构</h3><p>设计系统的架构需要支持持续演进。这意味着我们需要建立清晰的版本管理策略、向后兼容的变更机制和有效的沟通渠道。</p><p>一个好的设计系统架构应该允许新组件的引入、旧组件的废弃和现有组件的优化，同时最小化对下游消费者的影响。</p><h3>总结</h3><p>设计系统的未来不在于组件数量的堆砌，而在于建立一套完整的设计语言。通过清晰的原则定义、合理的令牌架构和可演进的系统设计，我们可以构建出真正服务于产品的设计系统。</p>'
  },
  {
    id: '3',
    title: '数字时代的注意力管理：如何在信息洪流中保持专注',
    category: '哲学思考',
    tags: ['生产力', '极简主义'],
    date: '2024年10月12日',
    readTime: '10 分钟阅读',
    author: '陈默',
    image: 'https://picsum.photos/seed/philosophy2024/1600/900',
    excerpt: '我们的注意力正在被无限分割。在算法推荐和信息流的时代，如何重新夺回对自己注意力的掌控权，进行深度工作和思考？',
    content: '<p class="font-body text-xl leading-relaxed mb-8 first-letter:text-7xl first-letter:font-headline first-letter:mr-3 first-letter:float-left first-letter:text-on-background">我们生活在一个注意力成为稀缺资源的时代。每天，无数的应用程序、社交媒体和新闻推送都在争夺我们有限的注意力。在这场看不见的战争中，我们正在逐渐失去深度思考和专注工作的能力。</p><h2>注意力的经济学</h2><p>在数字经济中，注意力就是货币。每一个应用的设计都在试图最大化用户的停留时间，从无限滚动的信息流到精心设计的通知提醒，这些机制都在利用人类心理的弱点来捕获注意力。</p><p>理解这一点是夺回注意力控制权的第一步。当我们意识到自己的注意力正在被系统性地收割时，就能开始有意识地管理它。</p><blockquote>"在信息丰富的世界里，信息的丰富意味着其他事物的贫乏——注意力的贫乏。"<br>—— Herbert Simon</blockquote><h3>深度工作的价值</h3><p>Cal Newport提出的"深度工作"概念为我们提供了一个有力的框架。深度工作是指在无干扰的状态下专注于认知要求高的任务，它能够产生难以复制的价值并提升技能。</p><p>在碎片化工作的时代，能够持续进行深度工作的人将拥有巨大的竞争优势。这不是因为深度工作本身变得更重要了，而是因为能够做到深度工作的人越来越稀少。</p><h3>实践方法</h3><p>以下是一些经过验证的注意力管理方法：</p><ul class="space-y-2 mb-6 pl-6 list-disc"><li><strong>时间块工作法：</strong>将一天划分为若干专注时间块，每个时间块只处理一类任务</li><li><strong>数字极简主义：</strong>定期审视自己使用的数字工具，只保留真正有价值的</li><li><strong>环境设计：</strong>创造有利于专注的物理和数字环境</li><li><strong>通知管理：</strong>关闭非必要通知，设定固定的信息查看时间</li></ul><h3>重新定义效率</h3><p>真正的效率不是在单位时间内处理更多的信息，而是在重要的事情上投入足够深度的注意力。当我们能够区分紧急和重要，能够在喧嚣中保持清醒，就已经赢得了注意力战争的一半。</p><p>另一半则是建立可持续的专注习惯。这需要时间和练习，但回报是巨大的——更高质量的思考、更有创造性的工作和更充实的内心生活。</p><h3>总结</h3><p>注意力管理不是一项技巧，而是一种生活方式的选择。在数字时代，选择专注就是选择自由。通过理解注意力的运作机制、培养深度工作的习惯和建立支持性的环境，我们可以重新成为自己注意力的主人。</p>'
  },
  {
    id: '4',
    title: '现代CSS架构：从原子化到语义化的平衡',
    category: '前端开发',
    tags: ['前端', 'CSS'],
    date: '2024年10月5日',
    readTime: '14 分钟阅读',
    author: '陈默',
    image: 'https://picsum.photos/seed/frontend2024/1600/900',
    excerpt: 'Tailwind等原子化CSS框架带来了开发效率的提升，但也带来了新的问题。如何在开发效率、可维护性和语义化之间找到最佳平衡点？',
    content: '<p class="font-body text-xl leading-relaxed mb-8 first-letter:text-7xl first-letter:font-headline first-letter:mr-3 first-letter:float-left first-letter:text-on-background">CSS的发展经历了从手写样式到预处理器，再到原子化框架的演变。每一次变革都试图解决特定的痛点，但也带来了新的挑战。本文将探讨现代CSS架构中原子化与语义化之间的平衡之道。</p><h2>原子化CSS的兴起</h2><p>Tailwind CSS的流行标志着原子化CSS方法论的主流化。通过将CSS属性映射为简洁的类名，原子化框架极大地提升了开发效率，减少了命名决策的认知负担。</p><p>然而，原子化CSS也带来了一些问题：</p><ul class="space-y-2 mb-8 pl-6 list-disc"><li>HTML模板变得冗长，充斥着大量的工具类</li><li>组件级别的样式复用变得困难</li><li>对于复杂的响应式布局，类名组合可能变得难以理解</li><li>新团队成员的学习曲线虽然低，但精通需要时间</li></ul><blockquote>"任何足够复杂的CSS解决方案都包含了半个编程语言。"<br>—— CSS演进规律</blockquote><h3>语义化CSS的价值</h3><p>语义化CSS强调使用有意义的类名来描述组件的用途而非外观。这种方法的优势在于：</p><ul class="space-y-2 mb-6 pl-6 list-disc"><li>HTML更具可读性，类名传达了设计意图</li><li>样式变更可以集中在CSS文件中进行</li><li>组件的样式与结构解耦，便于维护</li><li>更符合关注点分离的传统工程原则</li></ul><h3>寻找平衡点</h3><p>在实际项目中，纯粹的原子化或纯粹的语义化都不是最优解。我们需要在两者之间找到一个平衡点，这个平衡点取决于项目的规模、团队的技能和产品的生命周期。</p><p>以下是一个实用的分层策略：</p><ul class="space-y-2 mb-6 pl-6 list-disc"><li><strong>基础层：</strong>使用设计令牌定义核心变量（颜色、间距、字体）</li><li><strong>工具层：</strong>使用原子化类处理布局和间距等通用样式</li><li><strong>组件层：</strong>使用语义化类名定义组件的专属样式</li><li><strong>页面层：</strong>仅在必要时使用页面级别的样式覆盖</li></ul><h3>CSS原生能力的崛起</h3><p>随着CSS自定义属性、Container Queries、Cascade Layers等现代特性的普及，CSS原生能力越来越强大。这意味着我们可以用更少的工具实现同样的效果。</p><p>Cascade Layers特别值得关注，它为CSS的层叠规则提供了显式的控制机制，这在以前只能通过命名约定和特异性管理来实现。</p><h3>总结</h3><p>现代CSS架构的核心不是选择原子化还是语义化，而是理解每种方法的适用场景，并在项目中灵活运用。通过分层策略和现代CSS特性的结合，我们可以构建出既高效又可维护的样式系统。</p>'
  },
  {
    id: '5',
    title: '从零到一：我的独立博客搭建之路',
    category: '技术思考',
    tags: ['前端', '极简主义'],
    date: '2024年9月20日',
    readTime: '8 分钟阅读',
    author: '陈默',
    image: 'https://picsum.photos/seed/blog2024/1600/900',
    excerpt: '为什么在社交媒体如此发达的今天，我仍然选择搭建独立博客？分享从技术选型到设计实现的完整过程。',
    content: '<p class="font-body text-xl leading-relaxed mb-8 first-letter:text-7xl first-letter:font-headline first-letter:mr-3 first-letter:float-left first-letter:text-on-background">在Medium、公众号、知乎等平台如此便利的今天，为什么还要花时间搭建独立博客？这个问题的答案涉及技术自主权、内容所有权和个人品牌建设等多个层面。</p><h2>为什么选择独立博客</h2><p>平台提供了便利的发布工具和现成的读者群体，但也意味着你将内容的控制权交给了别人。算法可能随时改变，平台的政策可能调整，你辛苦积累的内容可能一夜之间失去曝光。</p><p>独立博客给予你完全的控制权——从内容到呈现方式，从域名到数据，一切都在你的掌控之中。</p><blockquote>"拥有自己的平台，是数字时代最基本的主权。"<br>—— 独立开发者宣言</blockquote><h3>技术选型</h3><p>在技术选型上，我遵循了极简主义原则：没有使用重型框架，而是选择了纯HTML+CSS+JS的方案。这样做的优势是：</p><ul class="space-y-2 mb-6 pl-6 list-disc"><li>零构建依赖，维护成本极低</li><li>加载速度极快，用户体验好</li><li>完全掌控每一行代码</li><li>SEO友好，搜索引擎可以完美索引</li></ul><h3>设计理念</h3><p>设计风格参考了"Editorial Scholasticism"设计系统，采用学术期刊式的排版风格。大留白、衬线标题字体和无衬线正文字体的搭配，营造出安静、专注的阅读氛围。</p><p>这种设计风格的核心是"留白即内容"——通过精心控制的空白区域，引导读者的视线流动，创造呼吸感。</p><h3>总结</h3><p>搭建独立博客不仅仅是技术实践，更是一种态度的表达。它代表了对内容质量的追求、对技术自主权的重视，以及对数字身份的认真对待。</p>'
  },
  {
    id: '6',
    title: '阅读的艺术：如何在碎片化时代进行深度阅读',
    category: '哲学思考',
    tags: ['生产力'],
    date: '2024年9月10日',
    readTime: '9 分钟阅读',
    author: '陈默',
    image: 'https://picsum.photos/seed/reading2024/1600/900',
    excerpt: '在140字推文和30秒短视频的时代，长文阅读正在成为一种稀缺能力。如何重新培养深度阅读的习惯？',
    content: '<p class="font-body text-xl leading-relaxed mb-8 first-letter:text-7xl first-letter:font-headline first-letter:mr-3 first-letter:float-left first-letter:text-on-background">我们每天都在阅读——消息、新闻、社交媒体帖子。但这种浅层的信息浏览与真正的深度阅读有着本质的区别。深度阅读是一种主动的、沉浸式的认知活动，它要求我们投入时间和精力去理解、思考和反思。</p><h2>阅读的三个层次</h2><p>Mortimer Adler在《如何阅读一本书》中将阅读分为四个层次，在现代语境下，我们可以简化为三个：</p><ul class="space-y-2 mb-8 pl-6 list-disc"><li><strong>浏览式阅读：</strong>快速扫描获取大意，适合筛选信息</li><li><strong>分析式阅读：</strong>逐字逐句理解，适合学习新知识</li><li><strong>主题式阅读：</strong>围绕一个主题多本书交叉阅读，适合构建知识体系</li></ul><blockquote>"阅读是与伟大心灵对话的方式。在碎片化时代，这种对话比以往任何时候都更加珍贵。"</blockquote><h3>培养深度阅读的实践</h3><p>深度阅读能力的恢复需要刻意的练习。以下是一些实用的方法：</p><ul class="space-y-2 mb-6 pl-6 list-disc"><li>每天固定30分钟的无干扰阅读时间</li><li>阅读时做笔记，与作者进行思想对话</li><li>定期回顾阅读笔记，建立知识之间的联系</li><li>从短篇小说开始，逐步增加阅读长度</li></ul><h3>数字阅读的挑战与机遇</h3><p>数字设备既是阅读的干扰源，也是强大的阅读工具。关键在于如何正确使用。电子书阅读器、阅读模式浏览器扩展和笔记工具都可以增强我们的阅读体验。</p><h3>总结</h3><p>深度阅读不仅仅是一种技能，更是一种生活方式。它让我们在喧嚣中找到宁静，在碎片中构建体系，在快餐文化中保持思考的深度。</p>'
  }
];

function getPostById(id) {
  return BLOG_POSTS.find(function(p) { return p.id === id; }) || null;
}

function getPostsByCategory(category) {
  if (category === 'all') return BLOG_POSTS;
  return BLOG_POSTS.filter(function(p) { return p.category === category; });
}

function getPostsByTag(tag) {
  if (tag === 'all') return BLOG_POSTS;
  return BLOG_POSTS.filter(function(p) { return p.tags.indexOf(tag) !== -1; });
}

function searchPosts(query) {
  if (!query) return [];
  var q = query.toLowerCase();
  return BLOG_POSTS.filter(function(p) {
    return p.title.toLowerCase().indexOf(q) !== -1 ||
           p.excerpt.toLowerCase().indexOf(q) !== -1 ||
           p.category.toLowerCase().indexOf(q) !== -1 ||
           p.content.toLowerCase().indexOf(q) !== -1 ||
           p.tags.some(function(t) { return t.toLowerCase().indexOf(q) !== -1; });
  });
}

function getCategoryStats() {
  var stats = {};
  BLOG_POSTS.forEach(function(p) {
    stats[p.category] = (stats[p.category] || 0) + 1;
  });
  return stats;
}

function getAllTags() {
  var tags = {};
  BLOG_POSTS.forEach(function(p) {
    p.tags.forEach(function(t) {
      tags[t] = (tags[t] || 0) + 1;
    });
  });
  return tags;
}

// Merge user-created posts from localStorage
(function mergeUserPosts() {
  try {
    var userPosts = JSON.parse(localStorage.getItem('userBlogPosts') || '[]');
    userPosts.forEach(function(post) {
      if (!BLOG_POSTS.some(function(p) { return p.id === post.id; })) {
        BLOG_POSTS.push(post);
      }
    });
  } catch(e) {}
})();

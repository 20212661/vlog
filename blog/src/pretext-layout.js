/**
 * Pretext 文本布局引擎集成模块
 * 
 * 提供两个核心功能：
 * 1. measureTextHeight — 计算文本在指定宽度下的精确高度
 * 2. splitTextByLines — 按行分割文本（用于虚拟滚动 / 精确滚动）
 * 
 * 依赖：@chenglou/pretext
 */

import { prepare, layout } from '@chenglou/pretext';

// ============================================================
// 字体配置 — 与 Tailwind CSS / Noto Serif SC / Work Sans 保持一致
// ============================================================

const FONT_CONFIG = {
  // 正文：与 Tailwind font-body (Work Sans) 对齐
  body: {
    font: '16px Work Sans, sans-serif',
    lineHeight: 28,  // leading-relaxed ≈ 1.75 × 16
  },
  // 大标题：与 font-headline (Noto Serif SC) 对齐
  headline: {
    font: '700 24px Noto Serif SC, serif',
    lineHeight: 36,
  },
  // 小标题
  subheading: {
    font: '700 20px Noto Serif SC, serif',
    lineHeight: 30,
  },
  // 引用
  quote: {
    font: 'italic 20px Noto Serif SC, serif',
    lineHeight: 34,
  },
  // 标签 / 辅助文字
  label: {
    font: '12px Work Sans, sans-serif',
    lineHeight: 18,
  },
};

/**
 * 从 HTML 内容中提取纯文本段落
 * 将 HTML 字符串拆分为 [{ type, text }] 数组
 */
function parseHTMLSegments(html) {
  var segments = [];
  // 用临时 DOM 解析
  var div = document.createElement('div');
  div.innerHTML = html;

  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      var t = node.textContent.trim();
      if (t) segments.push({ type: 'body', text: t });
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    var tag = node.tagName.toLowerCase();
    if (tag === 'h2') {
      segments.push({ type: 'headline', text: node.textContent.trim() });
    } else if (tag === 'h3') {
      segments.push({ type: 'subheading', text: node.textContent.trim() });
    } else if (tag === 'blockquote') {
      segments.push({ type: 'quote', text: node.textContent.trim() });
    } else if (tag === 'p') {
      // 段落内容可能包含内联元素，递归提取文本
      var text = node.textContent.trim();
      if (text) segments.push({ type: 'body', text: text });
    } else if (tag === 'li') {
      segments.push({ type: 'body', text: '• ' + node.textContent.trim() });
    } else {
      // 其他标签递归处理
      for (var i = 0; i < node.childNodes.length; i++) {
        walk(node.childNodes[i]);
      }
    }
  }

  for (var i = 0; i < div.childNodes.length; i++) {
    walk(div.childNodes[i]);
  }
  return segments;
}

// ============================================================
// 核心 API 1：测量文本高度
// ============================================================

/**
 * 计算一段文本（或 HTML 内容）在指定容器宽度下的精确高度
 * 
 * @param {string} content — 纯文本或 HTML 字符串
 * @param {number} containerWidth — 容器宽度（px）
 * @param {object} [options] — 可选配置
 * @param {string} [options.font] — 自定义字体字符串（覆盖默认 body 字体）
 * @param {number} [options.lineHeight] — 自定义行高（px，覆盖默认值）
 * @param {boolean} [options.isHTML] — content 是否为 HTML（默认 true）
 * @returns {{ totalHeight: number, segments: Array<{ type, text, height, lineCount }> }}
 */
export function measureTextHeight(content, containerWidth, options) {
  options = options || {};
  var isHTML = options.isHTML !== false;

  // 单段纯文本快速路径
  if (!isHTML) {
    var fontStr = options.font || FONT_CONFIG.body.font;
    var lh = options.lineHeight || FONT_CONFIG.body.lineHeight;
    var prepared = prepare(content, fontStr);
    var result = layout(prepared, containerWidth, lh);
    return {
      totalHeight: result.height,
      segments: [{
        type: 'body',
        text: content,
        height: result.height,
        lineCount: result.lineCount,
      }],
    };
  }

  // HTML 内容：按段落拆分，分别测量后累加
  var htmlSegments = parseHTMLSegments(content);
  var totalHeight = 0;
  var results = [];
  var GAP = 24; // 段落间距（与 Tailwind mb-6 对齐）

  for (var i = 0; i < htmlSegments.length; i++) {
    var seg = htmlSegments[i];
    var config = FONT_CONFIG[seg.type] || FONT_CONFIG.body;
    var prepared = prepare(seg.text, config.font);
    var result = layout(prepared, containerWidth, config.lineHeight);
    var segHeight = result.height;

    totalHeight += segHeight;
    if (i < htmlSegments.length - 1) totalHeight += GAP;

    results.push({
      type: seg.type,
      text: seg.text,
      height: segHeight,
      lineCount: result.lineCount,
    });
  }

  return { totalHeight: totalHeight, segments: results };
}

// ============================================================
// 核心 API 2：按行分割文本
// ============================================================

/**
 * 将文本按行分割，返回每一行的内容和位置信息
 * 
 * @param {string} text — 纯文本内容
 * @param {number} containerWidth — 容器宽度（px）
 * @param {object} [options] — 可选配置
 * @param {string} [options.font] — 自定义字体字符串
 * @param {number} [options.lineHeight] — 自定义行高（px）
 * @returns {{ lines: Array<{ text, startIndex, endIndex, width, height, y }>, totalHeight: number }}
 */
export function splitTextByLines(text, containerWidth, options) {
  options = options || {};
  var fontStr = options.font || FONT_CONFIG.body.font;
  var lineHeight = options.lineHeight || FONT_CONFIG.body.lineHeight;

  var prepared = prepare(text, fontStr);
  var result = layout(prepared, containerWidth, lineHeight);

  // 从 prepared 中获取每行信息
  // Pretext layout 结果包含 lines 数组
  var lines = [];
  var totalHeight = result.height;
  var currentY = 0;

  if (result.lines && result.lines.length > 0) {
    for (var i = 0; i < result.lines.length; i++) {
      var line = result.lines[i];
      lines.push({
        text: line.text || '',
        startIndex: line.startIndex || 0,
        endIndex: line.endIndex || (line.text ? line.text.length : 0),
        width: line.width || containerWidth,
        height: lineHeight,
        y: currentY,
        lineNumber: i,
      });
      currentY += lineHeight;
    }
  } else {
    // 降级：如果 Pretext 版本不提供 lines，手动拆分
    var lineCount = result.lineCount || 1;
    var charsPerLine = Math.ceil(text.length / lineCount);
    for (var i = 0; i < lineCount; i++) {
      var start = i * charsPerLine;
      var end = Math.min(start + charsPerLine, text.length);
      lines.push({
        text: text.substring(start, end),
        startIndex: start,
        endIndex: end,
        width: containerWidth,
        height: lineHeight,
        y: currentY,
        lineNumber: i,
      });
      currentY += lineHeight;
    }
  }

  return { lines: lines, totalHeight: totalHeight };
}

// ============================================================
// 工具函数：从 CSS 计算样式生成 Pretext 字体字符串
// ============================================================

/**
 * 从 DOM 元素的实际渲染样式中提取字体字符串
 * 确保 Pretext 测量使用与 CSS 完全一致的字体
 * 
 * @param {HTMLElement} element — 目标 DOM 元素
 * @returns {{ font: string, lineHeight: number }}
 */
export function getFontFromElement(element) {
  var style = window.getComputedStyle(element);
  var fontSize = style.fontSize;
  var fontWeight = style.fontWeight;
  var fontStyle = style.fontStyle;
  var fontFamily = style.fontFamily;
  var lineHeightRaw = style.lineHeight;

  var fontStr = '';
  if (fontStyle === 'italic') fontStr += 'italic ';
  if (fontWeight !== '400' && fontWeight !== 'normal') fontStr += fontWeight + ' ';
  fontStr += fontSize + ' ' + fontFamily;

  var lineHeight = parseFloat(lineHeightRaw);
  if (isNaN(lineHeight)) {
    lineHeight = parseFloat(fontSize) * 1.75; // leading-relaxed fallback
  }

  return { font: fontStr, lineHeight: lineHeight };
}

// ============================================================
// 应用层 API：预览渲染器
// ============================================================

/**
 * 使用 Pretext 测量后，将内容渲染到预览容器
 * 替代原来的 innerHTML 直接注入
 * 
 * @param {HTMLElement} container — 预览容器 DOM
 * @param {object} postData — 文章数据 { title, category, author, content, ... }
 * @param {number} containerWidth — 容器宽度（px）
 */
export function renderPreview(container, postData, containerWidth) {
  // 1. 先用 innerHTML 构建基础 DOM 结构（保留 Tailwind 样式）
  container.innerHTML =
    '<div class="inline-block mb-6 px-4 py-1 bg-surface-container-low text-on-surface-variant font-label text-xs tracking-[0.2em] uppercase">' +
      escapeHTML(postData.category || '') +
    '</div>' +
    '<h1 class="font-headline text-3xl md:text-4xl mb-6 leading-tight">' +
      escapeHTML(postData.title || '未命名文章') +
    '</h1>' +
    '<div class="flex items-center gap-4 text-on-surface-variant font-label text-sm tracking-tight opacity-70 mb-12">' +
      '<span>' + escapeHTML(postData.author || '陈默') + '</span>' +
      '<span>•</span>' +
      '<span>' + new Date().toLocaleDateString('zh-CN') + '</span>' +
    '</div>' +
    '<div class="article-body"></div>';

  var bodyEl = container.querySelector('.article-body');

  // 2. 注入正文 HTML
  bodyEl.innerHTML = postData.content || '';

  // 3. 用 Pretext 测量关键元素，设置精确高度（避免 reflow 闪烁）
  var articleMeasure = container.closest('.article-measure') || container;
  var actualWidth = containerWidth || articleMeasure.offsetWidth || 680;

  // 测量所有段落级元素
  var blocks = bodyEl.querySelectorAll('p, h2, h3, blockquote, ul');
  blocks.forEach(function(block) {
    var fontInfo = getFontFromElement(block);
    var text = block.textContent.trim();
    if (!text) return;

    var measured = measureTextHeight(text, actualWidth, {
      font: fontInfo.font,
      lineHeight: fontInfo.lineHeight,
      isHTML: false,
    });

    // 将精确高度写回去（可选，用于消除布局抖动）
    block.dataset.pretextHeight = measured.totalHeight;
    block.dataset.pretextLines = measured.segments[0].lineCount;
  });

  // 4. 存储整体测量数据供外部使用
  var fullMeasured = measureTextHeight(postData.content || '', actualWidth, { isHTML: true });
  container.dataset.pretextTotalHeight = fullMeasured.totalHeight;
  container.dataset.pretextSegmentCount = fullMeasured.segments.length;

  return fullMeasured;
}

function escapeHTML(str) {
  var div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// 导出字体配置供外部使用
export { FONT_CONFIG };
/**
 * 嘱药官网交互脚本
 * 纯原生 JS（无依赖），兼容现代浏览器 + IE 11+ 降级
 * 功能：
 *  - 导航栏滚动阴影
 *  - 平滑滚动锚点跳转
 *  - 导航项自动高亮（IntersectionObserver）
 *  - 移动端汉堡菜单
 *  - 返回顶部按钮
 */
(function () {
  'use strict';

  // ========== DOM 引用 ==========
  var nav = document.getElementById('nav');
  var navLinks = document.querySelector('.nav-links');
  var navLinkItems = document.querySelectorAll('.nav-link');
  var menuBtn = document.getElementById('menuBtn');
  var backTop = document.getElementById('backTop');
  var navH = 64; // 导航栏高度

  // ========== 导航栏滚动阴影 ==========
  function onScrollNav() {
    if (window.scrollY > 10) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  // ========== 返回顶部 ==========
  function onScrollBackTop() {
    if (window.scrollY > 400) {
      backTop.classList.add('show');
    } else {
      backTop.classList.remove('show');
    }
  }

  // ========== 平滑滚动到锚点 ==========
  /**
   * 滚动到指定元素
   * @param {HTMLElement} target 目标元素
   */
  function scrollToElement(target) {
    if (!target) return;
    var top = target.getBoundingClientRect().top + window.scrollY - navH + 1;

    // 优先使用原生 smooth，不支持则手动动画
    if ('scrollBehavior' in document.documentElement.style) {
      window.scrollTo({ top: top, behavior: 'smooth' });
    } else {
      animateScroll(top);
    }
  }

  /** 回退方案：手动动画滚动（兼容 IE） */
  function animateScroll(targetTop) {
    var startTop = window.scrollY;
    var distance = targetTop - startTop;
    var duration = 500;
    var startTime = null;

    function step(now) {
      if (startTime === null) startTime = now;
      var progress = Math.min((now - startTime) / duration, 1);
      // easeInOutCubic
      var eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      window.scrollTo(0, startTop + distance * eased);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  // 监听所有锚点链接点击
  document.addEventListener('click', function (e) {
    var target = e.target.closest && e.target.closest('a[href^="#"]');
    if (!target) return;

    var href = target.getAttribute('href');
    if (href.length <= 1) return; // 不是有效的锚点

    var el = document.getElementById(href.slice(1));
    if (!el) return;

    e.preventDefault();

    // 关闭移动端菜单
    if (navLinks) navLinks.classList.remove('open');

    scrollToElement(el);
  });

  // ========== 返回顶部按钮 ==========
  if (backTop) {
    backTop.addEventListener('click', function () {
      if ('scrollBehavior' in document.documentElement.style) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        animateScroll(0);
      }
    });
  }

  // ========== 移动端汉堡菜单 ==========
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      menuBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    // 点击外部区域关闭
    document.addEventListener('click', function (e) {
      if (!navLinks.classList.contains('open')) return;
      if (navLinks.contains(e.target)) return;
      if (menuBtn.contains(e.target)) return;
      navLinks.classList.remove('open');
      menuBtn.textContent = '☰';
    });
  }

  // ========== 导航项自动高亮 ==========
  function setupScrollSpy() {
    // 收集锚点目标
    var sectionIds = Array.prototype.map.call(navLinkItems, function (a) {
      var href = a.getAttribute('href');
      return href && href.length > 1 ? href.slice(1) : null;
    }).filter(Boolean);

    var sections = sectionIds.map(function (id) {
      return document.getElementById(id);
    }).filter(Boolean);

    if (!sections.length) return;

    // 优先使用 IntersectionObserver（现代浏览器）
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.id;
            Array.prototype.forEach.call(navLinkItems, function (link) {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      }, {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0
      });

      sections.forEach(function (s) { observer.observe(s); });
    } else {
      // 回退方案：scroll 事件 + getBoundingClientRect
      var onScrollSpy = function () {
        var current = '';
        var scrollY = window.scrollY + navH + 20;
        sections.forEach(function (s) {
          if (s.offsetTop <= scrollY) current = s.id;
        });
        if (!current) return;
        Array.prototype.forEach.call(navLinkItems, function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
      };
      window.addEventListener('scroll', onScrollSpy, { passive: true });
    }
  }

  // ========== 滚动事件合并监听 ==========
  var scrollThrottle = null;
  function onScroll() {
    if (scrollThrottle) return;
    scrollThrottle = requestAnimationFrame(function () {
      onScrollNav();
      onScrollBackTop();
      scrollThrottle = null;
    });
  }

  // ========== 初始化 ==========
  document.addEventListener('DOMContentLoaded', function () {
    onScrollNav();
    onScrollBackTop();
    setupScrollSpy();
    window.addEventListener('scroll', onScroll, { passive: true });
  });

})();

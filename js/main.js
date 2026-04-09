'use strict';

// ===========================
// DOMContentLoaded 以降に全処理を実行
// ===========================
document.addEventListener('DOMContentLoaded', () => {

  // ===========================
  // ヘッダースクロール検知
  // スクロール量に応じて .is-scrolled クラスをトグル
  // ===========================
  const siteHeader = document.getElementById('site-header');

  const handleHeaderScroll = () => {
    if (window.scrollY > 40) {
      siteHeader.classList.add('is-scrolled');
    } else {
      siteHeader.classList.remove('is-scrolled');
    }
  };

  // 初回チェック（ページ読み込み後にすでにスクロールしている場合）
  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });


  // ===========================
  // ハンバーガーメニューの開閉
  // ===========================
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu   = document.getElementById('mobile-menu');

  if (hamburgerBtn && mobileMenu) {

    // メニューの開閉切り替え
    const toggleMenu = (open) => {
      hamburgerBtn.classList.toggle('is-open', open);
      mobileMenu.classList.toggle('is-open', open);
      hamburgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
      // スクロール防止（メニュー展開中）
      document.body.style.overflow = open ? 'hidden' : '';
    };

    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('is-open');
      toggleMenu(!isOpen);
    });

    // モバイルメニュー内のリンクをクリックしたらメニューを閉じる
    const mobileNavLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
    });
  }


  // ===========================
  // スクロールアニメーション
  // Intersection Observer で .reveal-fade / .reveal-up を監視
  // 要素が画面に入ったら .is-visible クラスを付与
  // ===========================

  // アニメーション対象要素を取得
  const revealElements = document.querySelectorAll('.reveal-fade, .reveal-up');

  // Intersection Observer のコールバック
  const onIntersect = (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el    = entry.target;
      const delay = parseInt(el.dataset.delay ?? '0', 10);

      // data-delay 属性でアニメーション遅延を設定
      setTimeout(() => {
        el.classList.add('is-visible');
      }, delay);

      // 一度表示したら監視を解除（パフォーマンス最適化）
      observer.unobserve(el);
    });
  };

  const revealObserver = new IntersectionObserver(onIntersect, {
    root:       null,     // ビューポートを基準
    rootMargin: '0px 0px -60px 0px',  // 要素が60px手前で発火
    threshold:  0.1,
  });

  revealElements.forEach((el) => revealObserver.observe(el));


  // ===========================
  // Stats カウントアップアニメーション
  // .stat-number の data-count 属性の値まで数値を増加させる
  // ===========================
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');

  // 数値を指定期間かけてカウントアップする関数
  const animateCount = (el) => {
    const target   = parseInt(el.dataset.count, 10);
    const suffix   = el.dataset.suffix ?? '';
    const duration = 1600;     // アニメーション時間（ms）
    const startAt  = Date.now();

    // イージング：easeOutExpo
    const easeOut = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const tick = () => {
      const elapsed  = Date.now() - startAt;
      const progress = Math.min(elapsed / duration, 1);
      const current  = Math.round(easeOut(progress) * target);

      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  // Stats セクションが画面に入ったときにカウントアップ開始
  const countObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );

  statNumbers.forEach((el) => countObserver.observe(el));


  // ===========================
  // スムーズスクロール（アンカーリンク）
  // href="#section-id" のリンクをクリックしたときにスムーズスクロール
  // CSS の scroll-behavior: smooth; と併用
  // ===========================
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      // '#' のみの場合はトップへ
      if (href === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      // ヘッダー高さ分だけオフセットして遷移
      const headerH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h'),
        10
      ) || 72;

      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  // ===========================
  // フッターの著作権年を自動更新
  // ===========================
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

});

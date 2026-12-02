/* =========================================================
   habilis（ハビリス）トップページ
   1. お知らせ欄  2. スマホのメニュー  3. 開閉（詳しく見る・よくある質問）  4. ふわっと表示
   ========================================================= */

/* ---------- 1. お知らせ欄 ----------
   臨時休診などがあるときだけ、ここに書いてください。空のときは何も表示されません。
   例：{ date: '2026年12月28日', text: '12月29日〜1月3日は休診です。' }
*/
const NOTICES = [];

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 0. 画像の準備 ----------
     本番の画像（images/○○.webp）がまだ無いときは、仮画像（images/placeholder/○○.svg）を表示する。
     本番の画像をすべて置き終えたら、この処理は消してもかまいません */
  const usePlaceholder = function (img) {
    if (img.dataset.placeholder) return;
    img.dataset.placeholder = '1';
    img.src = img.getAttribute('src')
      .replace('images/', 'images/placeholder/')
      .replace(/\.(webp|jpe?g|png)$/, '.svg');
  };
  document.querySelectorAll('img[src^="images/"]').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) usePlaceholder(img);
    else img.addEventListener('error', function () { usePlaceholder(img); });
  });

  /* ボタンの水彩画像があれば、仮の色・枠から切り替える */
  [['btn-line-brush', 'has-line-brush'], ['btn-tel-brush', 'has-tel-brush'], ['btn-map-brush', 'has-map-brush']].forEach(function (b) {
    const img = new Image();
    img.onload = function () { document.documentElement.classList.add(b[1]); };
    img.src = 'images/' + b[0] + '.webp';
  });

  /* ---------- 1. お知らせ欄 ---------- */
  const notice = document.getElementById('notice');
  if (notice && NOTICES.length > 0) {
    NOTICES.forEach(function (n) {
      const p = document.createElement('p');
      p.className = 'notice__item';
      if (n.date) {
        const d = document.createElement('span');
        d.className = 'notice__date';
        d.textContent = n.date;
        p.appendChild(d);
      }
      p.appendChild(document.createTextNode(n.text));
      notice.appendChild(p);
    });
    notice.hidden = false;
  }

  /* ---------- 2. スマホのメニュー ---------- */
  const menuBtn = document.querySelector('.menu-btn');
  const gnav = document.getElementById('gnav');
  if (menuBtn && gnav) {
    const label = menuBtn.querySelector('.sr-only');
    const setMenu = function (open) {
      menuBtn.setAttribute('aria-expanded', String(open));
      gnav.classList.toggle('is-open', open);
      if (label) label.textContent = open ? 'メニューを閉じる' : 'メニューを開く';
    };
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    gnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* ---------- 3. 開閉（詳しく見る・よくある質問） ----------
     HTMLでは最初から開いた状態にしてあり（JavaScriptが無効でも読めるように）、ここで閉じる */
  const openPanel = function (btn, panel) {
    btn.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    if (reduceMotion.matches) { panel.style.height = 'auto'; return; }
    panel.style.height = panel.scrollHeight + 'px';
    const done = function (e) {
      if (e.target !== panel || e.propertyName !== 'height') return;
      panel.style.height = 'auto';
      panel.removeEventListener('transitionend', done);
    };
    panel.addEventListener('transitionend', done);
  };

  const closePanel = function (btn, panel) {
    btn.setAttribute('aria-expanded', 'false');
    if (reduceMotion.matches) { panel.style.height = '0px'; panel.hidden = true; return; }
    panel.style.height = panel.scrollHeight + 'px';
    panel.offsetHeight; // 高さを確定させてから0へ
    panel.style.height = '0px';
    const done = function (e) {
      if (e.target !== panel || e.propertyName !== 'height') return;
      if (btn.getAttribute('aria-expanded') === 'false') panel.hidden = true;
      panel.removeEventListener('transitionend', done);
    };
    panel.addEventListener('transitionend', done);
  };

  document.querySelectorAll('.acc-btn').forEach(function (btn) {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.setAttribute('aria-expanded', 'false');
    panel.style.height = '0px';
    panel.hidden = true;
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-expanded') === 'true') closePanel(btn, panel);
      else openPanel(btn, panel);
    });
  });

  /* ページ内リンクの先が閉じた中身のときは開く（訪問リハビリ → 料金の保険の流れ） */
  document.querySelectorAll('a[href="#price-insurance"]').forEach(function (a) {
    a.addEventListener('click', function () {
      const btn = document.querySelector('[aria-controls="panel-insurance"]');
      const panel = document.getElementById('panel-insurance');
      if (btn && panel && btn.getAttribute('aria-expanded') !== 'true') openPanel(btn, panel);
    });
  });

  /* ---------- 4. ふわっと表示 ---------- */
  const fades = document.querySelectorAll('.fade');
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    fades.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in'); // 一度出たら消さない
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    fades.forEach(function (el) {
      // ファーストビューは画面に入っているかに関係なく、読み込み直後に順番どおり表示する
      if (el.closest('.fv')) {
        requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('is-in'); }); });
      } else {
        io.observe(el);
      }
    });
  }
})();

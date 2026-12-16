/* ============================================================
   ui-theme.js — تبديل وضع العرض (لمس / كمبيوتر) وحفظه للمستخدم
   ملف مستقل: مفيش فيه أي حاجة خاصة بتطبيق معيّن.
   الاستخدام:
     <link rel="stylesheet" href="ui-theme.css">
     <script src="ui-theme.js" defer></script>
     أي عنصر فيه data-ui-toggle هيتحول لزرار تبديل تلقائيًا.
   API: UITheme.get() / UITheme.set('touch'|'computer') / UITheme.toggle() / UITheme.mount(root)
   ============================================================ */
(function () {
  var KEY = 'ui-mode';
  var MODES = ['touch', 'computer'];
  var root = document.documentElement;

  function read() {
    try {
      var v = localStorage.getItem(KEY);
      return MODES.indexOf(v) >= 0 ? v : null;
    } catch (e) { return null; }
  }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function apply(mode) {
    root.setAttribute('data-ui-mode', mode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && mode === 'computer') meta.setAttribute('content', '#0f766e');
    try {
      window.dispatchEvent(new CustomEvent('ui:mode', { detail: { mode: mode } }));
    } catch (e) {}
  }

  function label(mode) {
    return mode === 'computer' ? (root.dataset.uiLabelTouch || 'وضع اللمس') : (root.dataset.uiLabelComputer || 'وضع الكمبيوتر');
  }
  function icon(mode) {
    return mode === 'computer'
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>';
  }

  function buildButton() {
    var mode = current;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ui-mode-toggle';
    b.setAttribute('data-ui-toggle', '');
    b.setAttribute('aria-label', label(mode));
    b.innerHTML = icon(mode) + '<span>' + label(mode) + '</span>';
    b.addEventListener('click', function (e) {
      e.preventDefault();
      UITheme.toggle();
    });
    return b;
  }

  function mount(scope) {
    var host = scope || document;
    var slots = host.querySelectorAll('[data-ui-toggle]');
    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      if (slot.classList.contains('ui-mode-toggle')) continue;
      if (slot.querySelector && slot.querySelector('.ui-mode-toggle')) continue;
      slot.appendChild(buildButton());
    }
  }

  var current = 'touch';

  var UITheme = {
    get: function () { return current; },
    set: function (mode) {
      if (MODES.indexOf(mode) < 0) return;
      current = mode;
      write(mode);
      apply(mode);
      mount(document);
    },
    toggle: function () { UITheme.set(current === 'computer' ? 'touch' : 'computer'); },
    mount: mount
  };
  window.UITheme = UITheme;

  // الوضع الافتراضي: المحفوظ، وإلا لمس
  current = read() || 'touch';
  apply(current);

  // تركيب الزرار أول ما الصفحة تجهز + بعد أي إعادة رسم (لو التطبيق بيعيد بناء الهيدر)
  function boot() {
    mount(document);
    try {
      var mo = new MutationObserver(function () { mount(document); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

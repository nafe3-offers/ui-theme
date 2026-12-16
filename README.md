# ui-theme — الثيم المشترك

ملف تصميم واحد بيتشارك بين التطبيقات (تطبيق الدكتور، نظام الكمبيوتر، وأي تطبيق بعده).
مفيش فيه أي حاجة خاصة بتطبيق معيّن — كل حاجة متغير في `ui-theme.css`.

## الملفات
- `ui-theme.css` — المتغيرات + كلاسات المكونات + الوضعين.
- `ui-theme.js` — تبديل الوضع (لمس / كمبيوتر) وحفظه في `localStorage`.
- `index.html` — صفحة معاينة لكل المكونات في الوضعين.

## التركيب (سطرين)
```html
<link rel="stylesheet" href="https://nafe3-offers.github.io/ui-theme/ui-theme.css">
<script src="https://nafe3-offers.github.io/ui-theme/ui-theme.js" defer></script>
```

وبعدين حط `data-ui-toggle` على أي عنصر فاضي في الهيدر، الثيم هيحط فيه زرار التبديل:

```html
<div class="ui-row" data-ui-toggle></div>
```

## الوضعين
- `touch` (افتراضي): زرار 58px، خط 17px، مسافات مريحة، عمود واحد.
- `computer`: زرار 38px، خط 14px، شبكة 3 أعمدة، أرقام أكتر على الشاشة.

الوضع بيتحفظ في `localStorage` بمفتاح `ui-mode` ومايرجعش تلقائي.

## التخصيص
كل الألوان والأحجام متغيرات في `:root` و`html[data-ui-mode="..."]`:
`--ui-brand`, `--ui-bg`, `--ui-surface`, `--ui-ink`, `--ui-radius`, `--ui-btn-h`, `--ui-font`, `--ui-maxw`, `--ui-cols`, `--ui-stat-cols` …
غيّرها في مكان واحد وهيتمشي على كل التطبيقات.

## الكلاسات
`.ui-wrap .ui-card .ui-btn(--primary/--ghost/--ok/--warn/--danger/--wide/--sm) .ui-field .ui-input
.ui-stats .ui-stat .ui-grid .ui-chips .ui-chip .ui-table .ui-badge .ui-chart .ui-mode-toggle`
و`[data-ui-only="computer"]` / `[data-ui-only="touch"]` لإظهار عنصر في وضع واحد بس.

## API
`UITheme.get()` · `UITheme.set('touch'|'computer')` · `UITheme.toggle()` · `UITheme.mount(root)`
وفيه حدث `window` اسمه `ui:mode` بيتنادى مع كل تبديل.

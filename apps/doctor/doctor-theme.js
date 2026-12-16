/* لوحة وضع الكمبيوتر: أرقام ورسوم من بيانات التطبيق المحفوظة على الجهاز (بتظهر في وضع الكمبيوتر بس) */
(function () {
  var KEY = 'docapp:data:v1';
  function data() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function render() {
    var d = data(); if (!d || !d.appts) return;
    /* بنلاقي حاوية المحتوى (اللي فيها .stats أو .section) — مش حاوية الهيدر */
    var wraps = document.querySelectorAll('.wrap'), app = null;
    for (var i = 0; i < wraps.length; i++) {
      if (wraps[i].querySelector('.stats, .section')) { app = wraps[i]; break; }
    }
    if (!app) return;
    var box = document.getElementById('uiDash');
    if (!box) { box = document.createElement('div'); box.id = 'uiDash'; app.insertBefore(box, app.firstChild); }
    if (document.documentElement.getAttribute('data-ui-mode') !== 'computer') { box.innerHTML = ''; return; }
    var list = (d.appts || []).slice();
    var by = {}, money = 0, clinics = {};
    list.forEach(function (a) {
      var k = String(a.status || 'booked'); by[k] = (by[k] || 0) + 1;
      if (k === 'done') money += Number(a.fee) || 0;
      var c = String(a.clinicId || '-'); clinics[c] = (clinics[c] || 0) + 1;
    });
    var maxC = 1; Object.keys(clinics).forEach(function (k) { maxC = Math.max(maxC, clinics[k]); });
    var nameOf = function (id) {
      var h = (d.clinics || []).filter(function (c) { return String(c.id) === id; })[0];
      return h ? h.name : id;
    };
    var bars = Object.keys(clinics).map(function (k) {
      return '<div class="ui-chart__bar ui-chart__bar--strong" style="height:' + Math.round((clinics[k] / maxC) * 100) + '%"><b style="position:absolute;top:-20px;inset-inline:0;text-align:center;font-size:12px">' + clinics[k] + '</b><span>' + esc(nameOf(k)) + '</span></div>';
    }).join('');
    var rows = [['حجوزات', list.length], ['وصلوا', by.arrived || 0], ['تم الكشف', by.done || 0],
                ['لم يحضر', by.noshow || 0], ['ملغي', by.cancelled || 0], ['بانتظار الموافقة', by.pending || 0]]
      .map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td style="font-weight:800">' + r[1] + '</td></tr>'; }).join('');
    box.innerHTML =
      '<div class="ui-card"><div class="ui-card__title">لوحة الأرقام</div><div class="dash-grid">' +
        '<div><div class="ui-stats" style="--ui-stat-cols:2">' +
          '<div class="ui-stat"><div class="ui-stat__num">' + list.length + '</div><div class="ui-stat__label">حجوزات</div></div>' +
          '<div class="ui-stat"><div class="ui-stat__num">' + money + '</div><div class="ui-stat__label">دخل الكشف</div></div>' +
        '</div><table class="ui-table"><tbody>' + rows + '</tbody></table></div>' +
        '<div><div class="ui-card__title">توزيع الحجوزات على العيادات</div><div class="ui-chart">' +
          (bars || '<div class="ui-sub">مفيش حجوزات</div>') + '</div></div>' +
      '</div></div>';
  }
  function tick() { try { render(); } catch (e) {} }
  window.addEventListener('ui:mode', tick);
  document.addEventListener('DOMContentLoaded', tick);
  var n = 0, iv = setInterval(function () { tick(); if (++n > 240) clearInterval(iv); }, 1500);
  setTimeout(tick, 300); setTimeout(tick, 1200);
})();

/* ===== شركة النور — توليد PDF الفاتورة (A4، متعدد الصفحات) ===== */
(function () {
  'use strict';
  var B = window.Bebo;

  var LOGO = '<img src="data:image/png;base64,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" alt="">';

  var CSS = '' +
    '#pdfHost{position:fixed;left:-12000px;top:0;width:794px;z-index:-1}' +
    '.pdf-meas{font-family:Cairo,"Noto Kufi Arabic",Tahoma,sans-serif;direction:rtl;color:#12202E;background:#fff}' +
    '.pdf-meas.w794{width:794px}' +
    '.pdf-meas.w738{width:738px}' +
    '.pdf-page{width:794px;height:1123px;overflow:hidden;background:#fff;color:#12202E;' +
    'font-family:Cairo,"Noto Kufi Arabic",Tahoma,sans-serif;direction:rtl;display:flex;flex-direction:column;position:relative}' +

    /* ---- header ---- */
    '.pg-head{background:#14304F;color:#fff;padding:22px 30px 16px;display:flex;flex-direction:column;align-items:stretch;position:relative}' +
    '.pg-head-row{display:flex;align-items:center;justify-content:space-between;gap:20px}' +
    '.pg-legal-strip{margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,.26);display:flex;align-items:center;flex-wrap:wrap;gap:9px;font-size:11.5px;color:rgba(255,255,255,.93);font-weight:600}' +
    '.pg-legal-strip .num{color:#fff;font-weight:800}' +
    '.pg-legal-strip .ph{margin-right:auto;display:inline-flex;align-items:center;gap:5px;padding:3px 11px;border-radius:999px;background:rgba(255,255,255,.12)}' +
    '.pg-legal-strip .ldot{color:rgba(255,255,255,.5);font-size:13px}' +
    '.pg-legal-strip .lname{font-weight:700;color:rgba(255,255,255,.92)}' +
    '.pg-head:after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;background:#C9A227}' +
    '.pg-brand{display:flex;align-items:center;gap:16px;flex:1 1 auto;min-width:0}' +
    '.pg-logo{width:54px;height:54px;flex:0 0 auto}' +
    '.pg-logo img,.slogo img{width:100%;height:100%;object-fit:contain;display:block}' +
    '.pg-btxt{flex:1 1 auto;min-width:0;padding-right:2px}' +
    '.pg-name{font-size:23px;font-weight:700;line-height:1.28;white-space:normal;max-width:430px}' +
    '.pg-tag{font-size:12px;color:rgba(255,255,255,.8);margin-top:4px;white-space:nowrap}' +
    '.pg-legal{font-size:9px;color:rgba(255,255,255,.55);margin-top:4px;white-space:nowrap;letter-spacing:.3px}' +
    '.pg-meta{text-align:left;min-width:200px;flex:0 0 auto;padding-left:2px}' +
    '.pg-kicker{font-size:12px;font-weight:600;color:rgba(255,255,255,.78)}' +
    '.pg-no{font-size:25px;font-weight:700;margin-top:3px;font-variant-numeric:tabular-nums;direction:ltr;text-align:left}' +
    '.pg-date{font-size:12.5px;color:rgba(255,255,255,.9);margin-top:5px}' +
    '.pg-chip{display:inline-block;margin-top:9px;font-size:11.5px;font-weight:700;padding:4px 12px;border-radius:999px;color:#fff}' +
    '.pg-chip.ok{background:#1E7B4F}.pg-chip.part{background:#B9871F}.pg-chip.no{background:#B23A32}' +

    /* slim header for pages 2+ */
    '.pg-slim{background:#14304F;color:#fff;padding:14px 30px 13px;display:flex;align-items:center;justify-content:space-between;position:relative}' +
    '.pg-slim:after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:#C9A227}' +
    '.pg-slim .s1{display:flex;align-items:center;gap:12px;font-size:15px;font-weight:700;flex:0 0 auto}' +
    '.pg-slim .slogo{width:30px;height:30px;flex:0 0 auto}' +
    '.pg-slim .s2{font-size:12px;color:rgba(255,255,255,.85);font-variant-numeric:tabular-nums}' +

    /* ---- body ---- */
    '.pg-body{padding:22px 30px 4px;flex:1 1 auto;display:flex;flex-direction:column;min-height:0}' +
    '.p-cust{border:1px solid #E3E9F0;border-right:4px solid #14304F;border-radius:8px;padding:13px 16px;background:#F7F9FC;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:18px}' +
    '.p-cust-l2{text-align:left;font-size:12.5px;color:#4A5A63;line-height:1.7}' +
    '.p-cust-l2 b{display:block;font-size:11px;color:#1C3A5A;font-weight:700;margin-bottom:3px}' +
    '.p-cust-h{font-size:11.5px;color:#14304F}' +
    '.p-cust-n{font-size:19px;font-weight:700;margin-top:3px;color:#0F2A44}' +
    '.p-cust-l{font-size:12.5px;color:#4A5A63;margin-top:4px}' +

    /* table */
    '.p-thead{display:flex;align-items:center;background:#EDF2F8;color:#0F2A44;font-size:12px;font-weight:700;' +
    'border-bottom:1.5px solid #14304F;border-radius:7px 7px 0 0}' +
    '.p-trow{display:flex;align-items:center;font-size:13px;border-bottom:1px solid #E9EEF3;page-break-inside:avoid}' +
    '.p-trow.alt{background:#FAFBFD}' +
    '.p-thead>div,.p-trow>div{padding:10px 7px}' +
    '.c1{width:34px;flex:0 0 auto;text-align:center}' +
    '.c2{flex:1 1 auto;min-width:0;padding-right:10px!important}' +
    '.c3{width:124px;flex:0 0 auto;text-align:center;white-space:nowrap}' +
    '.c4{width:68px;flex:0 0 auto;text-align:center}' +
    '.c5{width:92px;flex:0 0 auto;text-align:center}' +
    '.c6{width:106px;flex:0 0 auto;text-align:center}' +
    '.p-trow .nm{font-weight:600;line-height:1.35}' +
    '.p-trow .b{font-weight:700;color:#0F2A44}' +

    /* bottom: tafqeet + notes + totals */
    '.p-bottom-row{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;margin-top:18px}' +
    '.p-left{flex:1 1 auto;min-width:0}' +
    '.p-taf{background:#FFF9E6;border:1px solid #F0E2B4;border-radius:8px;padding:10px 13px;font-size:12.5px;color:#6B5300;line-height:1.6}' +
    '.p-taf b{display:block;font-size:11.5px;color:#8A6D1F;font-weight:700;margin-bottom:3px}' +
    '.p-note{margin-top:12px;font-size:12.5px;color:#4A5A63;line-height:1.6}' +
    '.p-note b{color:#0F2A44}' +
    '.p-sign{margin-top:26px;display:flex;align-items:flex-end;gap:10px;font-size:11.5px;color:#14304F}' +
    '.p-sign i{display:block;flex:1 1 auto;border-bottom:1px dotted #9FB0BE;height:14px}' +
    '.p-tot{width:330px;flex:0 0 auto;border:1px solid #E3E9F0;border-radius:10px;overflow:hidden;background:#fff}' +
    '.p-tot-h{background:#14304F;color:#fff;font-size:12.5px;font-weight:700;padding:9px 14px}' +
    '.p-tot-b{padding:6px 14px 10px}' +
    '.p-tr{display:flex;justify-content:space-between;align-items:center;font-size:13px;padding:5px 0;color:#31414F}' +
    '.p-tr span:first-child{color:#5A6B78}' +
    '.p-tr.grand{font-size:18px;font-weight:700;color:#0F2A44;border-top:1.5px solid #14304F;margin-top:7px;padding-top:9px}' +
    '.p-tr.grand span:first-child{color:#0F2A44;font-weight:700}' +
    '.p-tr.paid{font-size:13px;padding-top:8px;border-top:1px solid #EDF1F5;margin-top:7px}' +
    '.p-tr.rem{font-weight:700;color:#B23A32}' +
    '.p-tr.rem span:first-child{color:#B23A32;font-weight:700}' +
    '.p-tr.rem.done{color:#1E7B4F}.p-tr.rem.done span:first-child{color:#1E7B4F}' +

    /* footer */
    '.pg-foot{margin-top:auto;border-top:1px solid #E3E9F0;padding:11px 30px 13px;display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#14304F}' +
    '.pg-foot .fr{display:flex;flex-direction:column;gap:2px}' +
    '.pg-foot .fb{color:#0F2A44;font-weight:700;font-size:11.5px}' +
    '.pg-foot .fl2{font-size:10px;color:#5A6B7C}' +
    '.pg-foot .fl3{font-size:10px;color:#14304F}' +
    '.pg-foot .fl{font-variant-numeric:tabular-nums}' +
    '.num{font-variant-numeric:tabular-nums;direction:ltr;unicode-bidi:isolate;display:inline-block}';

  var styleInjected = false;
  function injectStyle() {
    if (styleInjected) return;
    var s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
    styleInjected = true;
  }

  function esc(s) { return B.esc(s); }
  function n(v) { return '<span class="num">' + B.fmt(v) + '</span>'; }

  /* ---------- pieces ---------- */
  function statusOf(t) {
    if (t.rem <= 0) return { cls: 'ok', txt: 'مدفوعة' };
    if (t.paid > 0) return { cls: 'part', txt: 'مدفوعة جزئيًا' };
    return { cls: 'no', txt: 'غير مدفوعة' };
  }

  function legalStrip(st) {
    var bits = [];
    if (st.bizCR) bits.push('س.ت <span class="num">' + esc(st.bizCR) + '</span>');
    if (st.bizTax) bits.push('س.ض <span class="num">' + esc(st.bizTax) + '</span>');
    var addr = st.bizAddrLegal || st.bizAddr || '';
    if (addr) bits.push(esc(addr));
    var ph = st.bizPhone2 || st.bizPhone || '';
    var phHtml = ph ? '<span class="ph">موبايل <b class="num">' + esc(ph) + '</b></span>' : '';
    if (!bits.length && !phHtml) return '';
    return '<div class="pg-legal-strip">' + bits.join('<span class="ldot">·</span>') + phHtml + '</div>';
  }

  function headHtml(inv, st) {
    var t = B.invTotals(inv), s = statusOf(t);
    return '<div class="pg-head">' +
      '<div class="pg-head-row">' +
      '<div class="pg-brand"><div class="pg-logo">' + LOGO + '</div>' +
      '<div class="pg-btxt"><div class="pg-name">' + esc(st.bizLegal || st.bizName || 'شركة النور') + '</div>' +
      (st.bizLegalEn ? '<div class="pg-legal">' + esc(st.bizLegalEn) + '</div>' : '') + '</div></div>' +
      '<div class="pg-meta"><div class="pg-kicker">فاتورة</div>' +
      '<div class="pg-no">#' + esc(String(inv.no || '')) + '</div>' +
      '<div class="pg-date">' + esc(B.dmy(inv.date)) + '</div>' +
      '<div class="pg-chip ' + s.cls + '">' + s.txt + '</div></div>' +
      '</div>' + legalStrip(st) +
      '</div>';
  }

  function slimHeadHtml(inv, st) {
    return '<div class="pg-slim">' +
      '<div class="s1"><div class="slogo">' + LOGO + '</div><span>' + esc(st.bizName || 'شركة النور') + '</span></div>' +
      '<div class="s2">فاتورة رقم <span class="num">' + esc(String(inv.no || '')) + '</span> · ' + esc(B.dmy(inv.date)) + ' · تابع</div>' +
      '</div>';
  }

  function custHtml(inv, st) {
    var c = [];
    if (inv.cPhone) c.push('<span class="num">' + esc(B.showPhone ? B.showPhone(inv.cPhone) : inv.cPhone) + '</span>');
    if (inv.cArea) c.push(esc(inv.cArea));
    var nm = String(inv.cName || '').trim();
    var right = '<div><div class="p-cust-h">فاتورة إلى</div>' +
      (nm ? '<div class="p-cust-n">' + esc(nm) + '</div>' : '') + '</div>';
    var left = c.length
      ? '<div class="p-cust-l2"><b>بيانات العميل</b>' + c.join('<br>') + '</div>'
      : '<div class="p-cust-l2"><b>بيانات العميل</b>—</div>';
    return '<div class="p-cust">' + right + left + '</div>';
  }

  function theadHtml() {
    return '<div class="p-thead"><div class="c1">#</div><div class="c2">الصنف</div>' +
      '<div class="c3">الوحدة</div><div class="c4">الكمية</div>' +
      '<div class="c5">سعر الوحدة</div><div class="c6">الإجمالي</div></div>';
  }

  function lineKgP(l) {
    if (!l || l.kg == null || l.kg === '') return 1;
    var k = B.r2(l.kg);
    return k > 0 ? k : 1;
  }
  function lineAmtP(l) { return B.r2(B.r2(l.qty) * lineKgP(l) * B.r2(l.price)); }

  function rowHtml(l, i) {
    var kg = lineKgP(l);
    var unitTxt = (l.unit || '') + (kg > 1 ? ' · ' + B.fmt(kg) + ' كجم' : '');
    return '<div class="p-trow' + (i % 2 ? ' alt' : '') + '">' +
      '<div class="c1 num">' + (i + 1) + '</div>' +
      '<div class="c2 nm">' + esc(l.name || '') + '</div>' +
      '<div class="c3">' + esc(unitTxt) + '</div>' +
      '<div class="c4 num">' + B.fmt(l.qty) + '</div>' +
      '<div class="c5 num">' + B.fmt(l.price) + '</div>' +
      '<div class="c6 num b">' + B.fmt(lineAmtP(l)) + '</div></div>';
  }

  function bottomHtml(inv, st) {
    var t = B.invTotals(inv);
    var tot = '<div class="p-tot"><div class="p-tot-h">ملخص الحساب</div><div class="p-tot-b">' +
      '<div class="p-tr"><span>الإجمالي الفرعي</span>' + n(t.sub) + '</div>' +
      (t.disc ? '<div class="p-tr"><span>الخصم</span><span class="num">- ' + B.fmt(t.disc) + '</span></div>' : '') +
      (t.vatOn ? '<div class="p-tr"><span>ضريبة القيمة المضافة ' + Math.round(t.rate * 100) + '٪</span>' + n(t.vat) + '</div>' : '') +
      (t.ship ? '<div class="p-tr"><span>الشحن / النقل</span>' + n(t.ship) + '</div>' : '') +
      '<div class="p-tr grand"><span>الإجمالي</span><span class="num">' + B.fmt(t.total) + ' ج.م</span></div>' +
      '<div class="p-tr paid"><span>المدفوع</span><span class="num">' + B.fmt(t.paid) + ' ج.م</span></div>' +
      '<div class="p-tr rem' + (t.rem <= 0 ? ' done' : '') + '"><span>' + (t.rem <= 0 ? 'الحالة' : 'المتبقي') + '</span>' +
      '<span class="num">' + (t.rem <= 0 ? 'مدفوعة بالكامل' : B.fmt(t.rem) + ' ج.م') + '</span></div>' +
      '</div></div>';

    var left = '<div class="p-left">' +
      '<div class="p-taf"><b>المبلغ بالحروف</b>' + esc(B.tafqeet(t.total)) + '</div>' +
      (inv.note ? '<div class="p-note"><b>ملاحظات:</b> ' + esc(inv.note) + '</div>' : '') +
      '<div class="p-sign"><span>توقيع المستلم</span><i></i></div>' +
      '</div>';

    return left + tot;
  }

  function footHtml(st, page, total) {
    var l1 = [];
    var ph1 = st.bizPhone2 || st.bizPhone || '';
    if (ph1) l1.push('<span class="num">' + esc(ph1) + '</span>');
    var addr = st.bizAddrLegal || st.bizAddr || '';
    if (addr) l1.push(esc(addr));
    return '<div class="pg-foot">' +
      '<div class="fr">' + (l1.length ? '<span>' + l1.join(' · ') + '</span>' : '') + '</div>' +
      '<div class="fl">صفحة ' + page + ' من ' + total + '</div>' +
      '</div>';
  }

  /* ---------- layout ---------- */
  var H = 1123, W = 794, PAD_TOP = 22, GAP_FOOT = 14, GAP_TOTALS = 16;

  function heightOf(el) {
    if (!el) return 0;
    var cs = window.getComputedStyle(el);
    return el.getBoundingClientRect().height + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0);
  }

  function paginate(inv, st, host) {
    host.innerHTML =
      '<div class="pdf-meas w794" id="measA"></div>' +
      '<div class="pdf-meas w738" id="measB"></div>';
    var A = document.getElementById('measA'), C = document.getElementById('measB');
    A.innerHTML = '<div id="mHeadFull">' + headHtml(inv, st) + '</div>' +
      '<div id="mHeadSlim">' + slimHeadHtml(inv, st) + '</div>' +
      '<div id="mFoot">' + footHtml(st, 1, 1) + '</div>';
    var lines = inv.lines || [];
    C.innerHTML = '<div id="mCust">' + custHtml(inv, st) + '</div>' +
      '<div id="mThead">' + theadHtml() + '</div>' +
      '<div id="mRows">' + lines.map(function (l, i) { return '<div class="mrow">' + rowHtml(l, i) + '</div>'; }).join('') + '</div>' +
      '<div id="mBot">' + bottomHtml(inv, st) + '</div>';

    var hHead = heightOf(A.querySelector('#mHeadFull .pg-head'));
    var hSlim = heightOf(A.querySelector('#mHeadSlim .pg-slim'));
    var hFoot = heightOf(A.querySelector('#mFoot .pg-foot'));
    var hCust = heightOf(C.querySelector('#mCust .p-cust'));
    var hThead = heightOf(C.querySelector('#mThead .p-thead'));
    var hBot = heightOf(C.querySelector('#mBot .p-bottom-row'));
    var rowH = Array.prototype.map.call(C.querySelectorAll('#mRows .mrow'), function (e) {
      return heightOf(e.querySelector('.p-trow'));
    });

    var avail1 = H - hHead - hFoot - PAD_TOP - GAP_FOOT;
    var availN = H - hSlim - hFoot - PAD_TOP - GAP_FOOT;

    var pages = [], i = 0, first = true;
    while (i < rowH.length) {
      var avail = (first ? avail1 - hCust - hThead : availN - hThead);
      var take = [], used = 0;
      while (i < rowH.length && used + rowH[i] <= avail) { used += rowH[i]; take.push(i); i++; }
      if (!take.length) { take.push(i); used += rowH[i]; i++; }
      pages.push({ rows: take, used: used, avail: avail });
      first = false;
    }
    if (!pages.length) pages.push({ rows: [], used: 0, avail: avail1 - hCust - hThead });

    var last = pages[pages.length - 1];
    if (last.avail - last.used < hBot + GAP_TOTALS) pages.push({ rows: [], used: 0, avail: availN - hThead });
    pages[pages.length - 1].totals = true;

    return { pages: pages, rowH: rowH, lines: lines };
  }

  function pagesHtml(inv, st, plan) {
    var n = plan.pages.length;
    return plan.pages.map(function (p, idx) {
      var isFirst = idx === 0;
      var rows = p.rows.map(function (k) { return rowHtml(plan.lines[k], k); }).join('');
      return '<div class="pdf-page">' +
        (isFirst ? headHtml(inv, st) : slimHeadHtml(inv, st)) +
        '<div class="pg-body">' +
        (isFirst ? custHtml(inv, st) : '') +
        (p.rows.length ? theadHtml() + '<div class="p-tbody">' + rows + '</div>' : '') +
        (p.totals ? '<div class="p-bottom-row">' + bottomHtml(inv, st) + '</div>' : '') +
        '</div>' +
        footHtml(st, idx + 1, n) +
        '</div>';
    }).join('');
  }

  function safeName(inv) {
    var base = 'فاتورة شركة النور ' + inv.no + (inv.cName ? ' - ' + inv.cName : '');
    return base.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() + '.pdf';
  }

  function render(inv, st, host) {
    var plan = paginate(inv, st, host);
    host.innerHTML = pagesHtml(inv, st, plan);
    var pageEls = Array.prototype.slice.call(host.querySelectorAll('.pdf-page'));
    var jsPDF = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
    var pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });

    return pageEls.reduce(function (chain, el, idx) {
      return chain.then(function () {
        return window.html2canvas(el, {
          scale: 3, backgroundColor: '#ffffff', useCORS: true, logging: false,
          width: W, height: H, windowWidth: W, windowHeight: H
        }).then(function (canvas) {
          if (idx > 0) pdf.addPage();
          pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 210, 297, undefined, 'FAST');
        });
      });
    }, Promise.resolve()).then(function () {
      var blob = pdf.output('blob');
      host.innerHTML = '';
      return { blob: blob, name: safeName(inv), pages: pageEls.length };
    }).catch(function (e) { host.innerHTML = ''; throw e; });
  }

  function build(inv, st) {
    injectStyle();
    return new Promise(function (resolve, reject) {
      var host = document.getElementById('pdfHost');
      if (!host) { reject(new Error('no host')); return; }
      var start = function () {
        try { render(inv, st || {}, host).then(resolve, reject); } catch (e) { reject(e); }
      };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(start, 80); });
      else setTimeout(start, 150);
    });
  }

  window.BeboPDF = { build: build };
})();

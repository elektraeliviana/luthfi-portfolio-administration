(function () {
  'use strict';

  /* ==========================================================================
     FALLBACK DATASET (1:1 synced with data/admin-data.json and 3 .xlsx files)
     Ensures clean rendering both over HTTP/HTTPS and local file://
     ========================================================================== */
  var FALLBACK_DATA = {
    expense: {
      totalBudget: 151000000,
      totalActual: 142050000,
      remainingBudget: 8950000,
      utilizationPct: 94.1,
      voucherCount: 48,
      verifiedVouchers: 45,
      pendingVouchers: 3,
      verifiedPct: 93.8,
      overBudgetMonths: ['Jul 2026', 'Aug 2026'],
      monthly: [
        { month: 'Jan', fullMonth: 'Jan 2026', budget: 12000000, actual: 10850000, variance: 1150000, pctUsed: 90.4, status: 'WATCH (>90%)' },
        { month: 'Feb', fullMonth: 'Feb 2026', budget: 12000000, actual: 10600000, variance: 1400000, pctUsed: 88.3, status: 'ON TRACK' },
        { month: 'Mar', fullMonth: 'Mar 2026', budget: 12500000, actual: 11650000, variance: 850000, pctUsed: 93.2, status: 'WATCH (>90%)' },
        { month: 'Apr', fullMonth: 'Apr 2026', budget: 12000000, actual: 10450000, variance: 1550000, pctUsed: 87.1, status: 'ON TRACK' },
        { month: 'May', fullMonth: 'May 2026', budget: 12500000, actual: 11450000, variance: 1050000, pctUsed: 91.6, status: 'WATCH (>90%)' },
        { month: 'Jun', fullMonth: 'Jun 2026', budget: 12500000, actual: 11100000, variance: 1400000, pctUsed: 88.8, status: 'ON TRACK' },
        { month: 'Jul', fullMonth: 'Jul 2026', budget: 13000000, actual: 14950000, variance: -1950000, pctUsed: 115.0, status: 'OVER BUDGET' },
        { month: 'Aug', fullMonth: 'Aug 2026', budget: 13000000, actual: 14550000, variance: -1550000, pctUsed: 111.9, status: 'OVER BUDGET' },
        { month: 'Sep', fullMonth: 'Sep 2026', budget: 12500000, actual: 11150000, variance: 1350000, pctUsed: 89.2, status: 'ON TRACK' },
        { month: 'Oct', fullMonth: 'Oct 2026', budget: 12500000, actual: 10950000, variance: 1550000, pctUsed: 87.6, status: 'ON TRACK' },
        { month: 'Nov', fullMonth: 'Nov 2026', budget: 12500000, actual: 11400000, variance: 1100000, pctUsed: 91.2, status: 'WATCH (>90%)' },
        { month: 'Dec', fullMonth: 'Dec 2026', budget: 14000000, actual: 12950000, variance: 1050000, pctUsed: 92.5, status: 'WATCH (>90%)' }
      ]
    },
    attendance: {
      months: ['Feb 26', 'Mar 26', 'Apr 26', 'May 26', 'Jun 26', 'Jul 26', 'Aug 26', 'Sep 26', 'Oct 26', 'Nov 26', 'Dec 26', 'Jan 27'],
      teamAvgPct: 86.8,
      totalH: 125,
      totalI: 14,
      totalA: 5,
      staff: [
        { id: 'STF-01', role: 'Senior Admin Clerk', codes: ['H','H','H','H','H','H','H','H','H','H','H','H'], h: 12, i: 0, a: 0, pct: 100.0, tier: 'Sangat Bagus' },
        { id: 'STF-02', role: 'Document Controller', codes: ['H','H','H','H','H','I','H','H','H','H','H','H'], h: 11, i: 1, a: 0, pct: 91.7, tier: 'Sangat Bagus' },
        { id: 'STF-03', role: 'Order & Stock Admin', codes: ['H','H','H','H','H','H','H','H','H','I','H','H'], h: 11, i: 1, a: 0, pct: 91.7, tier: 'Sangat Bagus' },
        { id: 'STF-04', role: 'Shift Coordinator', codes: ['H','H','I','H','H','H','H','H','H','H','H','H'], h: 11, i: 1, a: 0, pct: 91.7, tier: 'Sangat Bagus' },
        { id: 'STF-05', role: 'Dispatch Admin Support', codes: ['H','H','H','H','I','H','H','H','H','H','I','H'], h: 10, i: 2, a: 0, pct: 83.3, tier: 'Bagus' },
        { id: 'STF-06', role: 'GA & Petty Cash Clerk', codes: ['H','H','H','H','H','H','I','H','H','H','H','H'], h: 11, i: 1, a: 0, pct: 91.7, tier: 'Sangat Bagus' },
        { id: 'STF-07', role: 'Data Entry Specialist', codes: ['H','H','H','H','H','H','H','H','I','H','H','H'], h: 11, i: 1, a: 0, pct: 91.7, tier: 'Sangat Bagus' },
        { id: 'STF-08', role: 'Operations Moderator', codes: ['H','I','H','H','H','H','H','A','H','H','H','H'], h: 10, i: 1, a: 1, pct: 83.3, tier: 'Bagus' },
        { id: 'STF-09', role: 'Onboarding Admin', codes: ['H','H','H','I','H','H','A','H','H','H','H','I'], h: 9, i: 2, a: 1, pct: 75.0, tier: 'Cukup' },
        { id: 'STF-10', role: 'Archive & Filing Staff', codes: ['H','H','H','H','H','H','H','I','H','H','A','H'], h: 10, i: 1, a: 1, pct: 83.3, tier: 'Bagus' },
        { id: 'STF-11', role: 'Night-Shift Support', codes: ['H','H','I','H','A','H','A','H','H','I','H','H'], h: 8, i: 2, a: 2, pct: 66.7, tier: 'Kurang' },
        { id: 'STF-12', role: 'Junior Admin Trainee', codes: ['H','H','H','H','H','I','H','H','H','H','H','H'], h: 11, i: 1, a: 0, pct: 91.7, tier: 'Sangat Bagus' }
      ],
      monthlyTeam: [
        { month: 'Feb 26', pct: 100.0 }, { month: 'Mar 26', pct: 91.7 }, { month: 'Apr 26', pct: 83.3 },
        { month: 'May 26', pct: 91.7 }, { month: 'Jun 26', pct: 83.3 }, { month: 'Jul 26', pct: 83.3 },
        { month: 'Aug 26', pct: 75.0 }, { month: 'Sep 26', pct: 83.3 }, { month: 'Oct 26', pct: 91.7 },
        { month: 'Nov 26', pct: 83.3 }, { month: 'Dec 26', pct: 83.3 }, { month: 'Jan 27', pct: 91.7 }
      ]
    },
    sop: {
      totalDocs: 14,
      currentCount: 8,
      dueSoonCount: 3,
      overdueCount: 3,
      rows: [
        { docId: 'SOP-ADM-001', title: 'Petty Cash Voucher & Monthly Reconciliation Procedure', department: 'Administration', version: 'v2.4', owner: 'Admin Lead', lastAmended: '2026-09-15', reviewDue: '2027-03-15', status: 'Current' },
        { docId: 'SOP-ADM-002', title: 'Incoming Mail, Vendor Invoice & Archive Filing Standard', department: 'Administration', version: 'v1.8', owner: 'Admin Clerk', lastAmended: '2026-10-01', reviewDue: '2027-04-01', status: 'Current' },
        { docId: 'SOP-DOC-003', title: 'Master Rulebook & Policy Amendment Approval Flow', department: 'Document Control', version: 'v3.2', owner: 'Doc Controller', lastAmended: '2026-11-10', reviewDue: '2027-05-10', status: 'Current' },
        { docId: 'SOP-DOC-004', title: 'File Naming Convention & Folder Hierarchy Guide', department: 'Document Control', version: 'v2.1', owner: 'Doc Controller', lastAmended: '2026-06-20', reviewDue: '2026-12-28', status: 'Due Soon' },
        { docId: 'SOP-OPS-005', title: 'Daily Garment Order Logging & End-of-Shift Stock Match', department: 'Warehouse & Stock', version: 'v2.0', owner: 'Stock Admin', lastAmended: '2026-08-12', reviewDue: '2027-02-12', status: 'Current' },
        { docId: 'SOP-OPS-006', title: 'Custom Order Verification (Nameless & Duplicate Check)', department: 'Warehouse & Stock', version: 'v1.5', owner: 'Stock Admin', lastAmended: '2026-05-18', reviewDue: '2026-11-18', status: 'Overdue' },
        { docId: 'SOP-LOG-007', title: 'Courier Waybill Manifest & Parcel Count Cutoff SOP', department: 'Logistics Dispatch', version: 'v2.3', owner: 'Dispatch Admin', lastAmended: '2026-10-22', reviewDue: '2027-04-22', status: 'Current' },
        { docId: 'SOP-LOG-008', title: 'Unclear Address Follow-Up & Retur Prevention Guide', department: 'Logistics Dispatch', version: 'v1.4', owner: 'Dispatch Admin', lastAmended: '2026-06-25', reviewDue: '2027-01-05', status: 'Due Soon' },
        { docId: 'SOP-HR-009', title: 'Staff Trial Recruitment & Scored Interview Rubric', department: 'HR & Staff Ops', version: 'v2.2', owner: 'HR Admin', lastAmended: '2026-09-28', reviewDue: '2027-03-28', status: 'Current' },
        { docId: 'SOP-HR-010', title: 'Quarterly Staff SWOT Evaluation & Coaching Record', department: 'HR & Staff Ops', version: 'v1.9', owner: 'HR Admin', lastAmended: '2026-05-05', reviewDue: '2026-11-05', status: 'Overdue' },
        { docId: 'SOP-HR-011', title: 'Monthly Attendance Code (H/I/A) & Leave Ledger Guide', department: 'HR & Staff Ops', version: 'v1.6', owner: 'HR Admin', lastAmended: '2026-11-01', reviewDue: '2027-05-01', status: 'Current' },
        { docId: 'SOP-GA-012', title: 'Office Equipment Maintenance & Vendor Service Log', department: 'General Affairs', version: 'v1.3', owner: 'GA Coordinator', lastAmended: '2026-07-01', reviewDue: '2027-01-10', status: 'Due Soon' },
        { docId: 'SOP-GA-013', title: 'Quarterly Office Stationery & Consumables Reorder Cap', department: 'General Affairs', version: 'v1.7', owner: 'GA Coordinator', lastAmended: '2026-10-14', reviewDue: '2027-04-14', status: 'Current' },
        { docId: 'SOP-ADM-014', title: 'Quarterly Conflict & Escalation Log Redaction Standard', department: 'Document Control', version: 'v1.2', owner: 'Doc Controller', lastAmended: '2026-04-10', reviewDue: '2026-10-10', status: 'Overdue' }
      ]
    }
  };

  var appData = FALLBACK_DATA;
  var budgetChart = null;
  var activeSopFilter = 'All';

  /* ---------- Theme Toggle (Light-First Crisp White + Optional Dark Mode) ---------- */
  function isDarkTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function updateThemeButton() {
    var icon = document.getElementById('themeIcon');
    var label = document.getElementById('themeLabel');
    var dark = isDarkTheme();
    if (icon) icon.innerHTML = dark ? '&#9728;' : '&#9790;';
    if (label) label.textContent = dark ? 'Light' : 'Dark';
  }

  function initThemeToggle() {
    updateThemeButton();
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var nextDark = !isDarkTheme();
      if (nextDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('admin_portfolio_theme', nextDark ? 'dark' : 'light');
      } catch (e) {}
      updateThemeButton();
      renderBudgetChart();
    });
  }

  /* ---------- Calm Hero Segmented-Ring Scroll Scrub ---------- */
  function initHeroRingScrub() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    var root = document.documentElement;
    var ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var deg = (window.scrollY || 0) * 0.035;
        root.style.setProperty('--ring-scroll-deg', deg.toFixed(2) + 'deg');
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Top-Left Portfolio Switcher ---------- */
  function initSwitcher() {
    var btn = document.getElementById('switcherBtn');
    var menu = document.getElementById('switcherMenu');
    if (!btn || !menu) return;

    function closeMenu() {
      menu.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && !btn.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Sticky 01-05 Progress Strip Scrollspy ---------- */
  function initProgressStrip() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.strip-link'));
    var sectionIds = ['overview', 'problem-framing', 'case-studies', 'dashboards', 'credentials-contact'];
    var sections = sectionIds
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || !sections.length || !links.length) return;

    function setActive(id) {
      links.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('data-section') === id);
      });
    }

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-24% 0px -60% 0px', threshold: 0.04 }
    );

    sections.forEach(function (sec) { obs.observe(sec); });
  }

  /* ---------- 3-Tier Dashboard Tabs ---------- */
  function initTierTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.tier-tab'));
    var panels = {
      strategic: document.getElementById('panel-strategic'),
      analytical: document.getElementById('panel-analytical'),
      operational: document.getElementById('panel-operational')
    };

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var tier = tab.getAttribute('data-tier');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        Object.keys(panels).forEach(function (key) {
          if (panels[key]) {
            panels[key].classList.toggle('is-active', key === tier);
          }
        });
        if (tier === 'strategic' && budgetChart) {
          budgetChart.resize();
        }
      });
    });
  }

  /* ---------- Strategic Tab: Chart.js Combo Chart + Dashed Variance Box ---------- */
  function renderBudgetChart() {
    var canvas = document.getElementById('budgetChart');
    if (!canvas || typeof window.Chart === 'undefined') return;

    var monthly = appData.expense.monthly;
    var labels = monthly.map(function (m) { return m.month; });
    var actuals = monthly.map(function (m) { return Number((m.actual / 1000000).toFixed(2)); });
    var budgets = monthly.map(function (m) { return Number((m.budget / 1000000).toFixed(2)); });

    var dark = isDarkTheme();
    var textColor = dark ? '#D1D5DB' : '#4B5563';
    var gridColor = dark ? 'rgba(156, 163, 175, 0.16)' : 'rgba(229, 231, 235, 0.9)';
    var barNormal = dark ? '#60A5FA' : '#1B3A5C';
    var barOver = '#FF5C28';
    var lineBudget = dark ? '#F9FAFB' : '#0F1115';
    var varianceStroke = dark ? '#FF6A3A' : '#B45309';
    var varianceFill = dark ? 'rgba(255, 92, 40, 0.12)' : 'rgba(255, 92, 40, 0.07)';

    var barColors = monthly.map(function (m) {
      return m.actual > m.budget ? barOver : barNormal;
    });

    var varianceFocusPlugin = {
      id: 'varianceFocusBox',
      beforeDatasetsDraw: function (chart) {
        var ctx = chart.ctx;
        var xScale = chart.scales.x;
        var yScale = chart.scales.y;
        if (!xScale || !yScale) return;

        var xJul = xScale.getPixelForValue(6);
        var xAug = xScale.getPixelForValue(7);
        var step = xAug - xJul;
        var left = xJul - step * 0.46;
        var right = xAug + step * 0.46;
        var top = yScale.top + 8;
        var bottom = yScale.bottom - 2;

        ctx.save();
        ctx.fillStyle = varianceFill;
        ctx.fillRect(left, top, right - left, bottom - top);

        ctx.strokeStyle = varianceStroke;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(left, top, right - left, bottom - top);

        ctx.setLineDash([]);
        ctx.fillStyle = varianceStroke;
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        var boxLabel = chart.width < 460 ? 'VARIANCE' : 'VARIANCE WINDOW';
        ctx.fillText(boxLabel, (left + right) / 2, top + 14);
        ctx.restore();
      }
    };

    if (budgetChart) {
      budgetChart.destroy();
    }

    budgetChart = new window.Chart(canvas, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            type: 'bar',
            label: 'Actual Spend (IDR M)',
            data: actuals,
            backgroundColor: barColors,
            borderRadius: 4,
            maxBarThickness: 32,
            order: 2
          },
          {
            type: 'line',
            label: 'Monthly Budget Cap (IDR M)',
            data: budgets,
            borderColor: lineBudget,
            backgroundColor: lineBudget,
            borderWidth: 2.2,
            pointRadius: 3.5,
            pointHoverRadius: 5,
            tension: 0.12,
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: textColor,
              font: { family: "'Plus Jakarta Sans', sans-serif", size: 12, weight: '600' },
              padding: 16
            }
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return ctx.dataset.label + ': IDR ' + ctx.parsed.y.toFixed(2) + 'M';
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: textColor, font: { family: "'JetBrains Mono', monospace", size: 11 } }
          },
          y: {
            min: 0,
            max: 18,
            grid: { color: gridColor },
            ticks: {
              stepSize: 3,
              color: textColor,
              font: { family: "'JetBrains Mono', monospace", size: 11 },
              callback: function (val) { return 'IDR ' + val + 'M'; }
            }
          }
        }
      },
      plugins: [varianceFocusPlugin]
    });
  }

  /* ---------- Analytical Tab: 12-Month H/I/A Attendance Heatmap ---------- */
  function renderAttendanceMatrix() {
    var head = document.getElementById('attendanceHead');
    var body = document.getElementById('attendanceBody');
    var foot = document.getElementById('attendanceFoot');
    if (!head || !body || !foot) return;

    var att = appData.attendance;
    var augIdx = att.months.indexOf('Aug 26');

    var headHtml = '<th>Staff</th><th>Role</th>';
    att.months.forEach(function (m, idx) {
      var cls = idx === augIdx ? ' class="ctr hm-focus-col"' : ' class="ctr"';
      headHtml += '<th' + cls + '>' + m.replace(' ', '<br/>') + '</th>';
    });
    headHtml += '<th class="ctr">% Hadir</th><th class="ctr">KPI Tier</th>';
    head.innerHTML = headHtml;

    body.innerHTML = att.staff.map(function (s) {
      var cells = s.codes.map(function (code, idx) {
        var focus = idx === augIdx ? ' hm-focus-col' : '';
        return '<td class="hm-cell hm-' + code + focus + '" title="' + s.id + ' (' + att.months[idx] + '): ' + code + '">' + code + '</td>';
      }).join('');

      var tierCls = s.pct >= 90 ? 'status-current' : (s.pct >= 80 ? 'status-good' : (s.pct >= 70 ? 'status-duesoon' : 'status-overdue'));
      return '<tr>' +
        '<td class="mono">' + s.id + '</td>' +
        '<td style="white-space:nowrap;">' + s.role + '</td>' +
        cells +
        '<td class="ctr mono"><strong>' + s.pct.toFixed(1) + '%</strong></td>' +
        '<td class="ctr"><span class="status-chip ' + tierCls + '">' + s.tier + '</span></td>' +
        '</tr>';
    }).join('');

    var footCells = att.monthlyTeam.map(function (m, idx) {
      var focus = idx === augIdx ? ' hm-focus-col' : '';
      return '<td class="ctr mono' + focus + '"><strong>' + m.pct.toFixed(0) + '%</strong></td>';
    }).join('');

    foot.innerHTML = '<tr style="background:var(--bg-alabaster);">' +
      '<td colspan="2"><strong>Monthly Team % Hadir</strong></td>' +
      footCells +
      '<td class="ctr mono"><strong>' + att.teamAvgPct.toFixed(1) + '%</strong></td>' +
      '<td class="ctr mono">Avg</td>' +
      '</tr>';
  }

  /* ---------- Operational Tab: Filterable SOP Revision Register ---------- */
  function renderSopTable(filterStatus) {
    var tbody = document.getElementById('sopBody');
    if (!tbody) return;
    activeSopFilter = filterStatus;

    var rows = appData.sop.rows.filter(function (row) {
      return filterStatus === 'All' || row.status === filterStatus;
    });

    tbody.innerHTML = rows.map(function (r) {
      var chipCls = r.status === 'Current' ? 'status-current' : (r.status === 'Due Soon' ? 'status-duesoon' : 'status-overdue');
      return '<tr>' +
        '<td class="mono" style="white-space:nowrap;"><strong>' + r.docId + '</strong></td>' +
        '<td>' + r.title + '</td>' +
        '<td style="white-space:nowrap;">' + r.department + '</td>' +
        '<td class="ctr mono">' + r.version + '</td>' +
        '<td style="white-space:nowrap;">' + r.owner + '</td>' +
        '<td class="ctr mono" style="white-space:nowrap;">' + r.lastAmended + '</td>' +
        '<td class="ctr mono" style="white-space:nowrap;">' + r.reviewDue + '</td>' +
        '<td class="ctr"><span class="status-chip ' + chipCls + '">' + r.status + '</span></td>' +
        '</tr>';
    }).join('');
  }

  function initSopFilters() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-sop-filter]'));
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var status = btn.getAttribute('data-sop-filter');
        btns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderSopTable(status);
      });
    });
  }

  function hydrateKpis() {
    var exp = appData.expense;
    var att = appData.attendance;
    var sop = appData.sop;

    var setText = function (id, val) {
      var el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('exp-budget', 'IDR ' + (exp.totalBudget / 1000000).toFixed(1) + 'M');
    setText('exp-actual', 'IDR ' + (exp.totalActual / 1000000).toFixed(2) + 'M');
    setText('exp-util', exp.utilizationPct.toFixed(1) + '% used (IDR ' + (exp.remainingBudget / 1000000).toFixed(2) + 'M left)');
    setText('exp-verified', exp.verifiedPct.toFixed(1) + '%');
    setText('exp-vcount', exp.verifiedVouchers + ' / ' + exp.voucherCount + ' receipts verified');

    setText('att-avg', att.teamAvgPct.toFixed(1) + '%');
    setText('att-h', String(att.totalH));
    setText('att-i', String(att.totalI));
    setText('att-a', String(att.totalA));

    setText('sop-total', String(sop.totalDocs));
    setText('sop-current', String(sop.currentCount));
    setText('sop-duesoon', String(sop.dueSoonCount));
    setText('sop-overdue', String(sop.overdueCount));
    setText('cnt-all', String(sop.totalDocs));
    setText('cnt-current', String(sop.currentCount));
    setText('cnt-duesoon', String(sop.dueSoonCount));
    setText('cnt-overdue', String(sop.overdueCount));
  }

  function loadDataAndRender() {
    var finish = function () {
      hydrateKpis();
      renderBudgetChart();
      renderAttendanceMatrix();
      renderSopTable(activeSopFilter);
    };

    if (window.location.protocol && window.location.protocol.indexOf('http') === 0) {
      fetch('data/admin-data.json?t=' + Date.now())
        .then(function (res) { return res.ok ? res.json() : FALLBACK_DATA; })
        .then(function (json) {
          if (json && json.expense && json.attendance && json.sop) {
            appData = json;
          }
          finish();
        })
        .catch(finish);
    } else {
      finish();
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initHeroRingScrub();
    initSwitcher();
    initProgressStrip();
    initTierTabs();
    initSopFilters();
    loadDataAndRender();
  });
})();

/*
 * Band9 IELTS & PTE Institute — Website #21 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, courses, mock-tests,
 * registration, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: registrations show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Mock test tabs (mock-tests page) -------------------------------- */
  var tabIelts = $('tabIelts'), tabPte = $('tabPte');
  var mockIelts = $('mockIelts'), mockPte = $('mockPte');
  if (tabIelts && tabPte && mockIelts && mockPte) {
    function showTab(which) {
      var isIelts = which === 'ielts';
      tabIelts.classList.toggle('active', isIelts);
      tabPte.classList.toggle('active', !isIelts);
      tabIelts.setAttribute('aria-selected', isIelts);
      tabPte.setAttribute('aria-selected', !isIelts);
      mockIelts.hidden = !isIelts;
      mockPte.hidden = isIelts;
    }
    on(tabIelts, 'click', function () { showTab('ielts'); });
    on(tabPte, 'click', function () { showTab('pte'); });
  }

  /* --- Course filter (courses page) ------------------------------------ */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var tags = (card.getAttribute('data-courses') || '').split(' ');
          var show = f === 'all' || tags.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all 6 courses — fees include study material and mock tests.'
            : 'Showing ' + shown + ' course' + (shown === 1 ? '' : 's') +
              ' — fees include study material and mock tests.';
        }
      });
    });
  }

  /* --- Score checker (mock-tests page) --------------------------------- */
  // IELTS: overall band is the mean of the 4 modules, rounded to the
  // nearest 0.5 (standard IELTS rounding). PTE: overall is the mean of
  // the 4 communicative scores, rounded to the nearest whole number.
  var scoreForm = $('scoreForm'), scoreResult = $('scoreResult');
  if (scoreForm && scoreResult) {
    scoreForm.addEventListener('submit', function (e) {
      e.preventDefault();
      scoreResult.textContent = '';
      var test = $('scoreTest').value;
      var target = parseFloat($('scoreTarget').value);
      var l = parseFloat($('scoreListening').value);
      var r = parseFloat($('scoreReading').value);
      var w = parseFloat($('scoreWriting').value);
      var s = parseFloat($('scoreSpeaking').value);
      var max = test === 'ielts' ? 9 : 90;
      function bad(v) { return isNaN(v) || v < 0 || v > max; }
      if (bad(target) || bad(l) || bad(r) || bad(w) || bad(s)) {
        scoreResult.className = 'success show';
        scoreResult.style.borderColor = '#d97706';
        scoreResult.textContent = test === 'ielts'
          ? 'Please enter all five scores as IELTS bands between 0 and 9.'
          : 'Please enter all five scores as PTE scores between 10 and 90.';
        return;
      }
      var scores = [['Listening', l], ['Reading', r], ['Writing', w], ['Speaking', s]];
      var weakest = scores[0];
      scores.forEach(function (pair) { if (pair[1] < weakest[1]) weakest = pair; });
      var overall, gap, advice;
      if (test === 'ielts') {
        overall = Math.round(((l + r + w + s) / 4) * 2) / 2;
        gap = Math.round((target - overall) * 2) / 2;
        advice = gap <= 0
          ? 'You are already at your target band — a mock test will confirm it before you book the real test.'
          : gap <= 0.5
            ? 'You are half a band away. The Speaking & Writing Booster (3 weeks, Rs. 12,000) usually closes that gap.'
            : 'You are ' + gap + ' bands away. The full 6-week IELTS course with weekly mock tests is the right path.';
      } else {
        overall = Math.round((l + r + w + s) / 4);
        gap = Math.round(target - overall);
        advice = gap <= 0
          ? 'You are already at your target score — a mock test will confirm it before you book the real test.'
          : gap <= 10
            ? 'You are ' + gap + ' points away. The Speaking & Writing Booster (3 weeks, Rs. 12,000) usually closes that gap.'
            : 'You are ' + gap + ' points away. The full 5-week PTE course with lab practice and scored mocks is the right path.';
      }
      scoreResult.className = 'success show';
      scoreResult.style.borderColor = '#22a06b';
      var b = document.createElement('b');
      b.textContent = 'Your overall score is ' + overall + ' (target: ' + target + '). ';
      scoreResult.appendChild(b);
      scoreResult.appendChild(document.createTextNode(
        'Your weakest module is ' + weakest[0] + ' (' + weakest[1] + '). ' + advice +
        ' Book a full mock test to confirm — your first mock is free with any course.'));
    });
  }

  /* --- Registration form + live summary + reference + WhatsApp -------- */
  var test = 'IELTS';
  var testPick = $('testPick');
  var course = $('course'), batch = $('batch'), trainer = $('trainer');
  var dateEl = $('date'), fullName = $('fullName'), phone = $('phone');
  var sumTest = $('sumTest'), sumCourse = $('sumCourse'), sumBatch = $('sumBatch');
  var sumTrainer = $('sumTrainer'), sumDate = $('sumDate'), sumTotal = $('sumTotal');
  if (course && testPick) {
    var today = new Date();
    if (dateEl) dateEl.min = today.toISOString().split('T')[0];
    function fmtDate(v) {
      if (!v) return 'Select a date';
      var d = new Date(v + 'T00:00:00');
      return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }
    function update() {
      if (sumTest) sumTest.textContent = test;
      var opt = course.options[course.selectedIndex];
      if (sumCourse) sumCourse.textContent = opt.getAttribute('data-label');
      if (sumBatch && batch) sumBatch.textContent = batch.value;
      if (sumTrainer && trainer) sumTrainer.textContent = trainer.value;
      if (sumDate && dateEl) sumDate.textContent = fmtDate(dateEl.value);
      if (sumTotal) sumTotal.textContent = 'Rs. ' + Number(course.value).toLocaleString('en-PK');
    }
    testPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      testPick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      test = e.target.getAttribute('data-test');
      // Jump the course select to the first course for the chosen test.
      for (var i = 0; i < course.options.length; i++) {
        var tags = (course.options[i].getAttribute('data-test') || '').split(' ');
        if (tags.indexOf(test) > -1 || (test === 'Mock Test' && tags.indexOf('Mock') > -1)) {
          // 'Mock Test' options carry data-test="Mock Test" (two words).
          course.selectedIndex = i;
          break;
        }
        if (test === 'Mock Test' && course.options[i].getAttribute('data-test') === 'Mock Test') {
          course.selectedIndex = i;
          break;
        }
      }
      update();
    });
    [course, batch, trainer, dateEl].forEach(function (el) {
      if (el) { el.addEventListener('change', update); el.addEventListener('input', update); }
    });
    update();

    // Confirmation messages are built with DOM nodes + textContent only,
    // so anything the visitor types is shown as plain text and can never
    // inject markup into the page.
    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var regForm = $('regForm');
    if (regForm) regForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!fullName.value.trim() || !phone.value.trim() || !dateEl.value) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in your name, mobile number and a preferred start date, then confirm again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Registration reference, e.g. B9-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'B9-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Registration request received!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + fullName.value.trim() + '! You are registered for '));
      box.appendChild(msgEl('b', sumCourse.textContent));
      box.appendChild(msgText(' (' + test + ') in the '));
      box.appendChild(msgEl('b', batch.value));
      box.appendChild(msgText(' batch with '));
      box.appendChild(msgEl('b', trainer.value));
      box.appendChild(msgText(', starting '));
      box.appendChild(msgEl('b', fmtDate(dateEl.value)));
      box.appendChild(msgText('. Course fee: '));
      box.appendChild(msgEl('b', sumTotal.textContent));
      box.appendChild(msgText('. Your registration reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('We will call '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' shortly to confirm. Your first mock test is free — ask about it when we call.'));
      // WhatsApp confirmation: opens a pre-filled message to the institute.
      if (waWrap && waLink) {
        var msg = 'Hello Band9! I would like to confirm my registration ' + ref + ': ' +
          fullName.value.trim() + ' — ' + sumCourse.textContent + ' (' + test + ') in the ' +
          batch.value + ' batch with ' + trainer.value + ', starting ' + fmtDate(dateEl.value) +
          '. Course fee: ' + sumTotal.textContent + '.';
        waLink.href = 'https://wa.me/923007654321?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Message received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('We will reply to ' + ph + ' during institute hours.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Institute Open Now" only during the institute's --- */
  /* own opening hours (see the hours table). Times are minutes after   */
  /* midnight: 9:00=540, 21:00=1260, Fri break 13:00=780 to 15:00=900,  */
  /* Sun 10:00=600 to 14:00=840.                                       */
  function instituteOpenAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return within(600, 840);                    // Sunday 10:00 AM – 2:00 PM
    if (dow === 5) return within(540, 780) || within(900, 1260); // Friday 9–1 and 3–9
    return within(540, 1260);                                 // Mon–Thu & Sat 9:00 AM – 9:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = instituteOpenAt(new Date());
      statusTitle.textContent = open ? 'Institute Open Now' : 'Institute Closed — Opens 9:00 AM';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();

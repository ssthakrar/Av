(function () {
  // Mobile nav
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('is-open'); });
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  // Day / night shift toggle in the diagram
  var shiftBtns = document.querySelectorAll('.shift-btn');
  var shiftItems = document.querySelectorAll('#shiftList li');
  shiftBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var which = btn.getAttribute('data-shift');
      shiftBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      shiftItems.forEach(function (li) { li.hidden = li.getAttribute('data-shift') !== which; });
    });
  });

  // Illustrative revenue model
  var ids = ['chargers', 'sessions', 'kwh', 'margin', 'washes', 'washPrice', 'tasks', 'taskMargin', 'staged', 'stageFee', 'share'];
  var el = {};
  ids.forEach(function (id) { el[id] = document.getElementById(id); });
  var currency = document.getElementById('currency');

  function val(id) { return parseFloat(el[id].value); }
  function money(n) {
    var sym = currency.value;
    return sym + Math.round(n).toLocaleString('en-US');
  }
  function show(id, text) { document.getElementById(id).textContent = text; }

  function calc() {
    var days = 365;
    var charging = val('chargers') * val('sessions') * val('kwh') * val('margin') * days;
    var wash = val('washes') * val('washPrice') * days;
    var tasks = val('tasks') * val('taskMargin') * days;
    var staging = val('staged') * val('stageFee') * days;
    var total = charging + wash + tasks + staging;
    var share = val('share') / 100;
    var operator = total * share;

    show('chargersOut', val('chargers'));
    show('sessionsOut', val('sessions'));
    show('kwhOut', val('kwh'));
    show('marginOut', currency.value + val('margin').toFixed(2));
    show('washesOut', val('washes'));
    show('washPriceOut', currency.value + val('washPrice'));
    show('tasksOut', val('tasks'));
    show('taskMarginOut', currency.value + val('taskMargin'));
    show('stagedOut', val('staged'));
    show('stageFeeOut', currency.value + val('stageFee'));
    show('shareOut', val('share') + '%');

    show('rChg', money(charging));
    show('rWash', money(wash));
    show('rTask', money(tasks));
    show('rStage', money(staging));
    show('rTotal', money(total));
    show('annualOperator', money(operator));
    show('monthlyOperator', money(operator / 12));
  }

  ids.forEach(function (id) { el[id].addEventListener('input', calc); });
  currency.addEventListener('change', calc);
  calc();

  // Contact form: build a summary the visitor can copy or open in their email client.
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.name.value.trim() || !f.email.value.trim()) {
        (f.name.value.trim() ? f.email : f.name).focus();
        return;
      }
      var have = Array.prototype.slice.call(form.querySelectorAll('input[name=have]:checked')).map(function (c) { return c.value; });
      var lines = [
        'Site review request',
        'Country: ' + f.country.value,
        'Already have: ' + (have.length ? have.join(', ') : '-'),
        'Name: ' + f.name.value.trim(),
        'Email: ' + f.email.value.trim(),
        'Company: ' + (f.company.value.trim() || '-'),
        'Number of sites: ' + (f.sites.value || '-'),
        'Location: ' + (f.location.value.trim() || '-'),
        'Notes: ' + (f.message.value.trim() || '-')
      ];
      var body = lines.join('\n');
      document.getElementById('contactSummary').textContent = body;
      document.getElementById('mailLink').href = 'mailto:info@onehundredonegroup.com?subject=' +
        encodeURIComponent('Site review request - ' + (f.company.value.trim() || f.name.value.trim())) +
        '&body=' + encodeURIComponent(body);
      document.getElementById('contactDone').hidden = false;
      document.getElementById('contactDone').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    document.getElementById('copySummary').addEventListener('click', function () {
      var btn = this;
      var text = document.getElementById('contactSummary').textContent;
      try {
        navigator.clipboard.writeText(text).then(function () { btn.textContent = 'Copied'; }, function () { btn.textContent = 'Select and copy the text above'; });
      } catch (err) { btn.textContent = 'Select and copy the text above'; }
    });
  }
})();

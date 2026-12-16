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

  // Forms: build a summary the visitor can copy or open in their email client.
  function wireForm(opts) {
    var form = document.getElementById(opts.form);
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.name.value.trim() || !f.email.value.trim()) {
        (f.name.value.trim() ? f.email : f.name).focus();
        return;
      }
      var body = opts.lines(f).join('\n');
      document.getElementById(opts.summary).textContent = body;
      document.getElementById(opts.mail).href = 'mailto:info@onehundredonegroup.com?subject=' +
        encodeURIComponent(opts.subject + ' - ' + (f.company.value.trim() || f.name.value.trim())) +
        '&body=' + encodeURIComponent(body);
      var done = document.getElementById(opts.done);
      done.hidden = false;
      done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    document.getElementById(opts.copy).addEventListener('click', function () {
      var btn = this;
      var text = document.getElementById(opts.summary).textContent;
      try {
        navigator.clipboard.writeText(text).then(function () { btn.textContent = 'Copied'; }, function () { btn.textContent = 'Select and copy the text above'; });
      } catch (err) { btn.textContent = 'Select and copy the text above'; }
    });
  }

  wireForm({
    form: 'contactForm', summary: 'contactSummary', mail: 'mailLink', done: 'contactDone', copy: 'copySummary',
    subject: 'Site review request',
    lines: function (f) {
      var form = document.getElementById('contactForm');
      var have = Array.prototype.slice.call(form.querySelectorAll('input[name=have]:checked')).map(function (c) { return c.value; });
      return [
        'Site review request',
        'Name: ' + f.name.value.trim(),
        'Email: ' + f.email.value.trim(),
        'Company: ' + (f.company.value.trim() || '-'),
        'Number of sites: ' + (f.sites.value || '-'),
        'Location: ' + (f.location.value.trim() || '-'),
        'Already have: ' + (have.length ? have.join(', ') : '-'),
        'Funding preference: ' + f.funding.value,
        'Branding preference: ' + f.branding.value,
        'Notes: ' + (f.message.value.trim() || '-')
      ];
    }
  });

  wireForm({
    form: 'fleetForm', summary: 'fleetSummary', mail: 'fleetMail', done: 'fleetDone', copy: 'fleetCopy',
    subject: 'Fleet capacity request',
    lines: function (f) {
      return [
        'Fleet capacity request',
        'Fleet type: ' + f.fleettype.value,
        'Name: ' + f.name.value.trim(),
        'Email: ' + f.email.value.trim(),
        'Company: ' + (f.company.value.trim() || '-'),
        'Vehicles in fleet: ' + (f.vehicles.value || '-'),
        'Cities or corridors: ' + (f.location.value.trim() || '-'),
        'Needs: ' + (f.message.value.trim() || '-')
      ];
    }
  });
})();

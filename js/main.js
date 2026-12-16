(function () {
  // Remove any service worker or cache left behind by an earlier version of this site.
  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(function (regs) {
        var had = regs.length > 0;
        regs.forEach(function (r) { r.unregister(); });
        if (window.caches) { caches.keys().then(function (keys) { keys.forEach(function (k) { caches.delete(k); }); }); }
        if (had && !sessionStorage.getItem('af-sw-reloaded')) {
          sessionStorage.setItem('af-sw-reloaded', '1');
          location.reload();
        }
      }).catch(function () {});
    }
  } catch (err) {}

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
      document.getElementById(opts.mail).href = 'mailto:autonomy@auto-forecourt.com?subject=' +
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
        'Interest: ' + f.interest.value,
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
        'Capacity model: ' + f.model.value,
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

(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  // Field Notes signup.
  // If the form's action is still the placeholder, fall back to an email to Keith
  // so no signup is lost. Once a newsletter provider is chosen, put its form URL in
  // the form's action attribute (see README.md) and this fallback stops running.
  document.querySelectorAll('form.signup').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var action = form.getAttribute('action') || '';
      if (action.indexOf('REPLACE_WITH') !== 0) { return; }
      e.preventDefault();
      var hp = form.querySelector('.hp input');
      if (hp && hp.value) { return; }
      var name = (form.querySelector('[name=name]') || {}).value || '';
      var email = (form.querySelector('[name=email]') || {}).value || '';
      var body = 'Please add me to Field Notes.%0D%0AName: ' + encodeURIComponent(name) + '%0D%0AEmail: ' + encodeURIComponent(email);
      window.location.href = 'mailto:keith@ascentleadership.co?subject=' + encodeURIComponent('Subscribe me to Field Notes') + '&body=' + body;
      var msg = form.parentNode.querySelector('.signup-msg');
      if (msg) { msg.textContent = 'Your email app should open with a ready-to-send request. Thank you.'; }
    });
  });
})();

// © 2026 La Petite Visite. All rights reserved. See LICENSE.
// Small page behaviours.
(function () {
  // "Devine le prix ?" — reveal the price on click.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.prix button');
    if (btn) btn.parentNode.classList.add('open');
  });

  // Contact form: not connected to anything yet, it only shows the thank-you note.
  var form = document.getElementById('note-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.style.display = 'none';
    document.getElementById('thanks').style.display = 'block';
  });
})();

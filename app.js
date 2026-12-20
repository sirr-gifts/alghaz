/* «الألغاز» — سرّ | SIRR
   المحرّك واحد للاتجاهين. الحل والبدائل في data-answer / data-also على كل بطاقة. */
(function () {
  var cards = [].slice.call(document.querySelectorAll('.card'));
  var inside = document.getElementById('inside');
  var solved = 0;

  function norm(s) {
    return (s || '').trim()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/\s+/g, ' ');
  }

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  function answers(card) {
    var list = [card.dataset.answer || ''];
    if (card.dataset.also) list = list.concat(card.dataset.also.split('|'));
    return list.map(norm).filter(Boolean);
  }

  cards.forEach(function (card, i) {
    if (i > 0) card.classList.add('is-locked');

    var input = card.querySelector('input');
    var btn = card.querySelector('button');
    var hint = card.querySelector('.hintline');
    var tries = 0;

    function trySolve() {
      var val = norm(input.value);
      if (!val) { input.focus(); return; }

      if (answers(card).indexOf(val) !== -1) {
        card.classList.add('is-open');
        card.classList.remove('is-locked');
        solved++;
        hint.textContent = '';
        if (cards[i + 1]) {
          cards[i + 1].classList.remove('is-locked');
          cards[i + 1].querySelector('input').focus();
        } else {
          setTimeout(function () {
            inside.hidden = false;
            inside.scrollIntoView({ behavior: 'smooth', block: 'start' });
            startAudio();
          }, 800);
        }
        return;
      }

      tries++;
      card.classList.add('is-bad');
      setTimeout(function () { card.classList.remove('is-bad'); }, 420);
      hint.textContent = tries >= 2 ? 'مش هي. جرّب كلمة واحدة بس، بالعامية.' : 'مش هي. فكر تاني.';
      input.select();
    }

    btn.addEventListener('click', trySolve);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); trySolve(); }
    });
  });

  /* ------------------------------- الأغنية ------------------------------- */
  var audio = document.getElementById('audio');
  var player = document.getElementById('player');
  var plabel = document.getElementById('plabel');

  function startAudio() {
    if (!audio || !audio.paused) return;
    audio.play().then(function () {
      player.setAttribute('aria-pressed', 'true');
      plabel.textContent = 'اقفل الأغنية';
    }).catch(function () {});
  }

  if (player) {
    player.addEventListener('click', function () {
      if (audio.paused) {
        startAudio();
      } else {
        audio.pause();
        player.setAttribute('aria-pressed', 'false');
        plabel.textContent = 'شغّل الأغنية';
      }
    });
  }
})();

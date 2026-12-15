(function () {
  var MS_DAY = 86400000;

  function parse(d) {
    var p = d.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function formatRange(ev, locale) {
    var start = parse(ev.date);
    var end = ev.dateEnd ? parse(ev.dateEnd) : null;
    var full = { day: 'numeric', month: 'long', year: 'numeric' };
    if (!end || end.getTime() === start.getTime()) {
      return start.toLocaleDateString(locale, full);
    }
    var sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
    if (sameMonth) {
      if (locale.indexOf('en') === 0) {
        return end.toLocaleDateString(locale, { month: 'long' }) + ' ' + start.getDate() + '–' + end.getDate() + ', ' + end.getFullYear();
      }
      return start.getDate() + '. – ' + end.toLocaleDateString(locale, full);
    }
    return start.toLocaleDateString(locale, { day: 'numeric', month: 'long' }) + ' – ' + end.toLocaleDateString(locale, full);
  }

  function isUpcoming(ev, today) {
    var last = parse(ev.dateEnd || ev.date);
    return last.getTime() + MS_DAY > today.getTime();
  }

  function split(events) {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var upcoming = events.filter(function (e) { return isUpcoming(e, today); })
      .sort(function (a, b) { return parse(a.date) - parse(b.date); });
    var past = events.filter(function (e) { return !isUpcoming(e, today); })
      .sort(function (a, b) { return parse(b.date) - parse(a.date); });
    return { upcoming: upcoming, past: past };
  }

  window.AgotaEvents = { formatRange: formatRange, split: split, parse: parse };

  // ---- Homepage rendering ----
  function el(tag, cls, text, textEn) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    if (textEn) n.setAttribute('data-en', textEn);
    return n;
  }

  function card(ev, kind) {
    var a = el('article', 'event-card event-card--' + kind);

    var media = el('div', 'event-media');
    if (ev.photos && ev.photos.length) {
      var img = document.createElement('img');
      img.src = ev.photos[0];
      img.alt = ev.title;
      img.loading = 'lazy';
      media.appendChild(img);
    } else {
      media.classList.add('event-media--empty');
      var logo = document.createElement('img');
      logo.src = 'photos/agota-logo-stamp.png';
      logo.alt = '';
      media.appendChild(logo);
    }
    var badge = el('span', 'event-badge',
      kind === 'upcoming' ? 'Pripravujeme' : 'Boli sme tam',
      kind === 'upcoming' ? 'Coming up' : 'We were there');
    media.appendChild(badge);
    a.appendChild(media);

    var body = el('div', 'event-body');
    var meta = formatRange(ev, 'sk-SK') + (ev.time ? ' · ' + ev.time : '') + ' · ' + ev.place;
    var metaEn = formatRange(ev, 'en-GB') + (ev.time ? ' · ' + ev.time : '') + ' · ' + ev.place;
    body.appendChild(el('p', 'event-meta', meta, metaEn));
    body.appendChild(el('h3', 'event-title', ev.title, ev.titleEn));
    body.appendChild(el('p', 'event-desc', ev.description, ev.descriptionEn));

    if (ev.photos && ev.photos.length > 1) {
      var strip = el('div', 'event-strip');
      ev.photos.slice(1, 4).forEach(function (src) {
        var t = document.createElement('img');
        t.src = src; t.alt = ''; t.loading = 'lazy';
        strip.appendChild(t);
      });
      body.appendChild(strip);
    }

    var link = el('a', 'event-link', 'Pozrieť leták', 'View flyer');
    link.href = 'letak/?e=' + encodeURIComponent(ev.id);
    link.target = '_blank';
    link.rel = 'noopener';
    body.appendChild(link);

    a.appendChild(body);
    return a;
  }

  function render() {
    var up = document.getElementById('events-upcoming');
    var past = document.getElementById('events-past');
    if (!up || !past || !window.AGOTA_EVENTS) return;
    var groups = split(window.AGOTA_EVENTS);

    if (groups.upcoming.length) {
      groups.upcoming.forEach(function (e) { up.appendChild(card(e, 'upcoming')); });
    } else {
      up.appendChild(el('p', 'events-empty',
        'Nové termíny čoskoro. Sledujte nás na Instagrame.',
        'New dates coming soon. Follow us on Instagram.'));
    }

    if (groups.past.length) {
      groups.past.forEach(function (e) { past.appendChild(card(e, 'past')); });
    } else {
      document.getElementById('history-block').hidden = true;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();

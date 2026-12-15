/*
 * Súhlas s cookies. Analytika ani Google mapa sa nenačítajú, kým s nimi
 * návštevník nesúhlasí. Voľba je v cookie `agota_consent` (6 mesiacov).
 * Pri pridaní novej služby zvýš VERSION – súhlas sa vypýta znova.
 */
(function () {
  var COOKIE = 'agota_consent';
  var VERSION = '1';
  var MAX_AGE = 60 * 60 * 24 * 182;

  var analyticsLoaded = false;
  var panel, settings, analyticsBox, mapsBox, saveBtn, settingsBtn, opener;

  // Formát hodnoty: verzia.analytika.mapy, napr. "1.0.1"
  function read() {
    var match = document.cookie.match(new RegExp('(?:^|; )' + COOKIE + '=([^;]*)'));
    var parts = match ? match[1].split('.') : [];
    if (parts.length !== 3 || parts[0] !== VERSION) return null;
    return { analytics: parts[1] === '1', maps: parts[2] === '1' };
  }

  function write(choice) {
    document.cookie = COOKIE + '=' + [VERSION, choice.analytics ? 1 : 0, choice.maps ? 1 : 0].join('.') +
      '; Max-Age=' + MAX_AGE + '; Path=/; SameSite=Lax' +
      (location.protocol === 'https:' ? '; Secure' : '');
  }

  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    var script = document.createElement('script');
    script.defer = true;
    script.src = '/_vercel/insights/script.js';
    document.head.appendChild(script);
  }

  function showMap(show) {
    document.querySelectorAll('.map-frame[data-src]').forEach(function (frame) {
      var placeholder = frame.parentNode.querySelector('.map-consent');
      if (show && !frame.getAttribute('src')) frame.src = frame.dataset.src;
      if (!show) frame.removeAttribute('src');
      frame.hidden = !show;
      if (placeholder) placeholder.hidden = show;
    });
  }

  function apply(choice) {
    showMap(choice.maps);
    if (choice.analytics) loadAnalytics();
  }

  function el(tag, cls, sk, en) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (sk) node.textContent = sk;
    if (en) node.setAttribute('data-en', en);
    return node;
  }

  function button(cls, sk, en, onClick) {
    var node = el('button', cls, sk, en);
    node.type = 'button';
    node.addEventListener('click', onClick);
    return node;
  }

  function option(titleSk, titleEn, textSk, textEn, locked) {
    var label = el('label', 'privacy-option');
    var input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = input.disabled = !!locked;
    var text = el('span');
    text.appendChild(el('strong', '', titleSk, titleEn));
    text.appendChild(el('span', '', textSk, textEn));
    label.appendChild(input);
    label.appendChild(text);
    settings.appendChild(label);
    return input;
  }

  function showSettings(show) {
    settings.hidden = !show;
    saveBtn.hidden = !show;
    settingsBtn.hidden = show;
  }

  function save(choice) {
    write(choice);
    panel.hidden = true;
    // Spustený skript sa nedá odobrať, po odvolaní súhlasu preto stránku obnovíme.
    if (analyticsLoaded && !choice.analytics) {
      location.reload();
      return;
    }
    apply(choice);
    if (opener) opener.focus();
    opener = null;
  }

  function build() {
    panel = el('section', 'privacy-panel');
    panel.setAttribute('aria-labelledby', 'privacy-title');
    panel.tabIndex = -1;
    panel.hidden = true;

    var title = el('h2', '', 'Súbory cookies', 'Cookies');
    title.id = 'privacy-title';
    panel.appendChild(title);
    panel.appendChild(el('p', '',
      'Nevyhnutné cookies potrebujeme na fungovanie stránky. Analytiku a Google mapu zapneme len s vaším súhlasom, ktorý môžete kedykoľvek zmeniť v pätičke.',
      'We need necessary cookies to run the site. Analytics and Google Maps are only enabled with your consent, which you can change at any time in the footer.'));
    var more = el('a', '', 'Viac o cookies', 'More about cookies');
    more.href = '/cookies/';
    panel.appendChild(more);

    settings = el('div', 'privacy-settings');
    panel.appendChild(settings);
    option('Nevyhnutné', 'Necessary',
      'Uloženie tejto voľby a jazyka stránky. Vždy zapnuté.',
      'Stores this choice and the site language. Always on.', true);
    analyticsBox = option('Analytické', 'Analytics',
      'Súhrnná štatistika návštevnosti (Vercel Web Analytics).',
      'Aggregated visitor statistics (Vercel Web Analytics).');
    mapsBox = option('Externý obsah', 'External content',
      'Mapa od spoločnosti Google, ktorá môže ukladať vlastné cookies.',
      'A map from Google, which may set its own cookies.');

    var actions = el('div', 'privacy-actions');
    actions.appendChild(button('button', 'Prijať všetky', 'Accept all', function () {
      save({ analytics: true, maps: true });
    }));
    actions.appendChild(button('button', 'Odmietnuť voliteľné', 'Reject optional', function () {
      save({ analytics: false, maps: false });
    }));
    settingsBtn = button('secondary-cta', 'Nastavenia', 'Settings', function () {
      showSettings(true);
      analyticsBox.focus();
    });
    saveBtn = button('secondary-cta', 'Uložiť výber', 'Save selection', function () {
      save({ analytics: analyticsBox.checked, maps: mapsBox.checked });
    });
    actions.appendChild(settingsBtn);
    actions.appendChild(saveBtn);
    panel.appendChild(actions);
    document.body.appendChild(panel);
  }

  // Skript má `defer`: DOM je hotový a translate.js preloží panel na DOMContentLoaded.
  build();
  showSettings(false);

  var saved = read();
  if (saved) {
    apply(saved);
  } else {
    panel.hidden = false;
  }

  document.querySelectorAll('[data-privacy-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var current = read() || { analytics: false, maps: false };
      analyticsBox.checked = current.analytics;
      mapsBox.checked = current.maps;
      opener = btn;
      showSettings(true);
      panel.hidden = false;
      panel.focus();
    });
  });

  // Jednorazové zobrazenie mapy, uloženú voľbu nemení.
  document.querySelectorAll('[data-map-load]').forEach(function (btn) {
    btn.addEventListener('click', function () { showMap(true); });
  });
})();

(() => {
  const RATES = {
    compact: { label: 'Compact Manual', daily: 42 },
    suv: { label: 'Automatic SUV', daily: 74 },
    cabrio: { label: 'Convertible', daily: 88 }
  };

  const HUBS = {
    syros_port: 'Syros Port (Ermoupolis)',
    syros_airport: 'Syros Airport (JSY)',
    paros_port: 'Paros Port (Parikia)',
    chania_airport: 'Chania Airport (CHQ)'
  };

  const FAQ = {
    en: {
      ferry: {
        short: 'Late ferry at 22:30?',
        q: 'Ferry arrives at 22:30. Do you still deliver?',
        a: 'Yes. We track evening ferry arrivals live. Our agent waits outside Ermoupolis or Parikia gate with keys and pre-signed pass ready.',
        meta: 'Zero late-night surprise fee when pre-booked online'
      },
      deposit: {
        short: 'No credit card hold?',
        q: 'Can I book without a physical credit card hold?',
        a: 'Yes. Select Full Zero-Excess Protection at checkout or pay balance on arrival by card or cash after verifying your licence online.',
        meta: 'Instant clarity reduces abandoned WhatsApp chats'
      },
      insurance: {
        short: 'Child seats included?',
        q: 'Are child seats and extra drivers included?',
        a: 'One child seat and one additional driver are free when you book direct instead of via a broker marketplace.',
        meta: 'Direct booking perk converts price shoppers'
      }
    },
    el: {
      ferry: {
        short: 'Πλοίο στις 22:30;',
        q: 'Το πλοίο φτάνει 22:30. Γίνεται παράδοση στο λιμάνι;',
        a: 'Ναι. Παρακολουθούμε ζωντανά την άφιξη του πλοίου και παραδίδουμε το αυτοκίνητο έξω από την πύλη σε 2 λεπτά με έτοιμο συμβόλαιο.',
        meta: 'Χωρίς έξτρα χρέωση για καθυστέρηση πλοίου'
      },
      deposit: {
        short: 'Χωρίς πιστωτική;',
        q: 'Χρειάζεται εγγύηση σε πιστωτική κάρτα;',
        a: 'Μπορείτε να επιλέξετε πλήρη απαλλαγή χωρίς δέσμευση κάρτας, επιβεβαιώνοντας το δίπλωμα ηλεκτρονικά πριν την άφιξη.',
        meta: 'Μηδενίζει τα ερωτήματα της τελευταίας στιγμής'
      },
      insurance: {
        short: 'Παιδικό κάθισμα;',
        q: 'Περιλαμβάνεται παιδικό κάθισμα και δεύτερος οδηγός;',
        a: 'Ένα παιδικό κάθισμα και δεύτερος οδηγός παρέχονται δωρεάν μόνο στις απευθείας κρατήσεις από το site μας.',
        meta: 'Κίνητρο απευθείας κράτησης χωρίς προμήθεια'
      }
    }
  };

  let lang = 'en';
  let activeTopic = 'ferry';

  const hubEl = document.getElementById('hub');
  const carEl = document.getElementById('car');
  const daysEl = document.getElementById('days');
  const totalEl = document.getElementById('quote-total');
  const savedEl = document.getElementById('quote-saved');
  const summaryNoteEl = document.getElementById('quote-note');
  const waBtn = document.getElementById('send-wa-btn');

  function updateQuote() {
    if (!hubEl || !carEl || !daysEl) return;
    const hub = HUBS[hubEl.value] || HUBS.syros_port;
    const car = RATES[carEl.value] || RATES.compact;
    const days = Math.max(1, Math.min(30, parseInt(daysEl.value || '4', 10) || 4));
    const total = car.daily * days;
    const brokerFee = Math.round(total * 0.18);

    totalEl.textContent = `€${total}`;
    savedEl.textContent = `Saves €${brokerFee} fee`;
    summaryNoteEl.textContent = `${car.label}, ${days} days at ${hub} (0% commission)`;

    if (waBtn) {
      const msg = encodeURIComponent(
        `Direct Quote Request: ${car.label} for ${days} days, pickup ${hub}. Estimated direct total: €${total}.`
      );
      waBtn.href = `mailto:vasilakisrafail@gmail.com?subject=${encodeURIComponent('Aegean Drive Demo Booking Inquiry')}&body=${msg}`;
    }
  }

  function renderFaq() {
    const data = FAQ[lang] || FAQ.en;
    const item = data[activeTopic] || data.ferry;
    document.querySelectorAll('.cell-btn[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });
    document.querySelectorAll('.prompt-btn[data-topic]').forEach((btn) => {
      const t = btn.dataset.topic;
      btn.textContent = (data[t] && data[t].short) || btn.textContent;
      btn.setAttribute('aria-pressed', t === activeTopic ? 'true' : 'false');
    });
    const qEl = document.getElementById('concierge-q');
    const aEl = document.getElementById('concierge-a');
    const mEl = document.getElementById('concierge-meta');
    if (qEl) qEl.textContent = item.q;
    if (aEl) aEl.textContent = item.a;
    if (mEl) mEl.textContent = item.meta;
  }

  [hubEl, carEl, daysEl].forEach((el) => {
    if (el) el.addEventListener('input', updateQuote);
    if (el) el.addEventListener('change', updateQuote);
  });

  document.querySelectorAll('.cell-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang || 'en';
      renderFaq();
    });
  });

  document.querySelectorAll('.prompt-btn[data-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTopic = btn.dataset.topic || 'ferry';
      renderFaq();
    });
  });

  const signForm = document.getElementById('presign-form');
  const driverInput = document.getElementById('driver-name');
  const flightInput = document.getElementById('arrival-ref');
  const passStatus = document.getElementById('pass-status');
  const passDetail = document.getElementById('pass-detail');

  if (signForm) {
    signForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (driverInput && driverInput.value.trim()) || 'Maria Papadopoulou';
      const arrival = (flightInput && flightInput.value.trim()) || 'Blue Star Ferries 17:15';
      if (passStatus) passStatus.textContent = `Pre-signed pass locked for ${name}`;
      if (passDetail) passDetail.textContent = `Pickup reference: ${arrival}. Keys ready at port gate (demo state).`;
    });
  }

  updateQuote();
  renderFaq();
})();

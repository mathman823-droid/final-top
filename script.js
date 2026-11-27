// ==================== TESTIMONIALS SLIDER ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log("Slider script started");

    const slider = document.querySelector('.testimonials-slider');
    const track = document.querySelector('.slider-track');
    const prev = document.querySelector('.slider-prev');
    const next = document.querySelector('.slider-next');
    const tally = document.getElementById('testimonialTally');

    if (!track || !prev || !next) {
        console.log("Slider elements missing");
        return;
    }

    let index = 0;
    const total = 6;   // you have 6 slides

    function move() {
        track.style.transform = `translateX(-${index * 100}%)`;
        updateTally();
        updateHeight();
        console.log("Moved to slide", index);
    }

    function updateTally() {
        if (tally) tally.textContent = `${index + 1} of ${total}`;
    }

    function updateHeight() {
        if (!slider) return;
        const activeCard = track.children[index] && track.children[index].querySelector('.testimonial-card');
        if (activeCard) {
            slider.style.height = activeCard.getBoundingClientRect().height + 'px';
        }
    }

    prev.addEventListener('click', () => {
        index = (index - 1 + total) % total;
        move();
    });

    next.addEventListener('click', () => {
        index = (index + 1) % total;
        move();
    });

    window.addEventListener('resize', updateHeight);
    updateHeight();

    console.log("Listeners attached - click arrows now");
});

// ==================== LODGES CAROUSEL ====================
document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.lodges-track');
    const prev = document.querySelector('.lodge-prev');
    const next = document.querySelector('.lodge-next');

    if (!track || !prev || !next) return;

    let index = 0;
    const cards = document.querySelectorAll('.lodge-card');
    let visibleCards = 3;   // default for large screens

    function updateVisibleCards() {
        if (window.innerWidth <= 768) visibleCards = 1;
        else if (window.innerWidth <= 1024) visibleCards = 2;
        else visibleCards = 3;
    }

    function moveCarousel() {
        const cardWidth = cards[0].offsetWidth + 28; // card width + gap
        const maxIndex = Math.max(0, cards.length - visibleCards);
        index = Math.min(Math.max(0, index), maxIndex);
        
        track.style.transform = `translateX(-${index * cardWidth}px)`;
    }

    prev.addEventListener('click', () => {
        index--;
        moveCarousel();
    });

    next.addEventListener('click', () => {
        index++;
        moveCarousel();
    });

    // Update on resize
    window.addEventListener('resize', () => {
        updateVisibleCards();
        moveCarousel();
    });

    // Initialize
    updateVisibleCards();
    moveCarousel();

    console.log("Lodges carousel initialized");
});

let started = false;

function initMobileSlideshow() {
  if (window.innerWidth > 768 || started) return;

  started = true;

  const slides = [
    document.querySelector('.img-1'),
    document.querySelector('.img-2'),
    document.querySelector('.img-3'),
    document.querySelector('.img-4')
  ];

  let current = 0;

  slides[current].classList.add('active-slide');

  setInterval(() => {
    slides[current].classList.remove('active-slide');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active-slide');
  }, 5000);
}

document.addEventListener('DOMContentLoaded', initMobileSlideshow);

document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector('.carousel-track5');
  const thumb = document.querySelector('.carousel-scrollbar-thumb5');
  const scrollbar = document.querySelector('.carousel-scrollbar5');
  if (!track || !thumb || !scrollbar) return;

  // sync thumb when track scrolls
  track.addEventListener('scroll', function () {
    const scrollPercent = track.scrollLeft / (track.scrollWidth - track.offsetWidth);
    const maxThumbLeft = scrollbar.offsetWidth - thumb.offsetWidth;
    thumb.style.left = (scrollPercent * maxThumbLeft) + 'px';
  });

  // click scrollbar to jump
  scrollbar.addEventListener('click', function (e) {
    if (e.target === thumb) return;
    const rect = scrollbar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    track.scrollLeft = percent * (track.scrollWidth - track.offsetWidth);
  });

  // drag thumb
  let dragging = false;
  let startX = 0;
  let startScrollLeft = 0;

  thumb.addEventListener('mousedown', function (e) {
    dragging = true;
    startX = e.clientX;
    startScrollLeft = track.scrollLeft;
    e.preventDefault();
  });

  document.addEventListener('mousemove', function (e) {
    if (!dragging) return;
    const delta = e.clientX - startX;
    const maxThumbLeft = scrollbar.offsetWidth - thumb.offsetWidth;
    const scrollRatio = delta / maxThumbLeft;
    track.scrollLeft = startScrollLeft + scrollRatio * (track.scrollWidth - track.offsetWidth);
  });

  document.addEventListener('mouseup', () => dragging = false);

  // touch drag thumb
  thumb.addEventListener('touchstart', function (e) {
    dragging = true;
    startX = e.touches[0].clientX;
    startScrollLeft = track.scrollLeft;
  });

  document.addEventListener('touchmove', function (e) {
    if (!dragging) return;
    const delta = e.touches[0].clientX - startX;
    const maxThumbLeft = scrollbar.offsetWidth - thumb.offsetWidth;
    const scrollRatio = delta / maxThumbLeft;
    track.scrollLeft = startScrollLeft + scrollRatio * (track.scrollWidth - track.offsetWidth);
  });

  document.addEventListener('touchend', () => dragging = false);
});


document.addEventListener('DOMContentLoaded', function () {
  const carousel = document.getElementById('teamCarousel');
  if (!carousel) return;

  const leftArrow = document.querySelector('.carousel-arrow-left');
  const rightArrow = document.querySelector('.carousel-arrow-right');
  const tally = document.getElementById('teamTally');

  const cards = Array.from(carousel.querySelectorAll('.team-card'));
  const total = cards.length;
  let position = 0;

  // Measures real card widths + gap, so the offset stays correct across
  // every responsive breakpoint that resizes .team-card.
  function getOffset(idx) {
    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
    let offset = 0;
    for (let i = 0; i < idx; i++) {
      offset += cards[i].offsetWidth + gap;
    }
    return offset;
  }

  function move(animate) {
    carousel.style.transition = animate === false ? 'none' : 'transform 0.6s ease';
    carousel.style.transform = `translateX(${-getOffset(position)}px)`;
    updateTally();
  }

  function updateTally() {
    if (!tally) return;
    tally.textContent = `${position + 1} of ${total}`;
  }

  // Steps exactly one card per click, wrapping at both ends — every card
  // is always individually reachable, on any screen width.
  if (rightArrow) {
    rightArrow.addEventListener('click', () => {
      position = (position + 1) % total;
      move();
    });
  }

  if (leftArrow) {
    leftArrow.addEventListener('click', () => {
      position = (position - 1 + total) % total;
      move();
    });
  }

  move(false);

  window.addEventListener('resize', () => move(false));
});

document.addEventListener('DOMContentLoaded', function () {

  const track    = document.getElementById('reelTrack');
  const wrap     = document.getElementById('reelWrap');
  const prevBtn  = document.getElementById('reelPrev');
  const nextBtn  = document.getElementById('reelNext');
  const tally    = document.getElementById('reelTally');

  const realSlides = Array.from(track.children);
  const total      = realSlides.length;
  const GAP        = 15;

  /* Clone first & last for infinite loop */
  const cloneFirst = realSlides[0].cloneNode(true);
  const cloneLast  = realSlides[total - 1].cloneNode(true);
  cloneFirst.setAttribute('aria-hidden', 'true');
  cloneLast.setAttribute('aria-hidden', 'true');
  track.appendChild(cloneFirst);
  track.insertBefore(cloneLast, realSlides[0]);

  const allSlides  = Array.from(track.children);
  let activeIndex  = 1;

  /* Compute how far to translate so active slide is centred */
  function getOffset(idx) {
    const vw = wrap.offsetWidth;
    let accumulated = 0;
    for (let i = 0; i < idx; i++) {
      accumulated += allSlides[i].offsetWidth + GAP;
    }
    const activeW = allSlides[idx].offsetWidth;
    return accumulated + activeW / 2 - vw / 2;
  }

  /* Apply translate */
  function render(animate) {
    allSlides.forEach((s, i) => s.classList.toggle('active', i === activeIndex));

    track.style.transition = animate
      ? 'transform 0.72s cubic-bezier(0.77, 0, 0.18, 1)'
      : 'none';

    const offset = getOffset(activeIndex);
    track.style.transform = `translateX(-${offset}px)`;

    /* Update tally */
    const realIdx = ((activeIndex - 1) % total + total) % total;
    tally.textContent = `${realIdx + 1} / ${total}`;
  }

  function next() {
    activeIndex++;
    /* Jumped to clone-first → teleport to real first */
    if (activeIndex >= allSlides.length - 1) {
      render(true);
      setTimeout(() => { activeIndex = 1; render(false); }, 750);
    } else {
      render(true);
    }
  }

  function prev() {
    activeIndex--;
    /* Jumped to clone-last → teleport to real last */
    if (activeIndex <= 0) {
      render(true);
      setTimeout(() => { activeIndex = total; render(false); }, 750);
    } else {
      render(true);
    }
  }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft')  prev();
  });

  /* Mouse drag */
  let dragStartX = 0;
  let isDragging = false;

  wrap.addEventListener('mousedown', (e) => {
    isDragging = true;
    dragStartX = e.clientX;
  });

  document.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const delta = e.clientX - dragStartX;
    if (Math.abs(delta) > 60) delta < 0 ? next() : prev();
  });

  /* Init */
  render(false);

});

document.addEventListener('DOMContentLoaded', function () {
  (function () {
    const track   = document.getElementById('lodgesTrack');
    const wrap    = track.parentElement;
    const prevBtn = document.getElementById('lodgesoPrev');
    const nextBtn = document.getElementById('lodgesoNext');
    const tally   = document.getElementById('lodgesoTally');

    const cards    = Array.from(track.children);
    const total    = cards.length;
    let   perView  = 4;
    let   maxIndex = total - perView;
    let   totalPages = maxIndex + 1;
    let   current  = 0;

    function updatePerView() {
      perView = window.innerWidth <= 768 ? 1 : 4;
      maxIndex = total - perView;
      totalPages = maxIndex + 1;
      if (current > maxIndex) current = maxIndex;
    }

    function render(animate) {
      track.style.transition = animate
        ? 'transform 0.6s cubic-bezier(0.77, 0, 0.18, 1)'
        : 'none';

      const gap         = 20;
      const paddingLeft = 5;

      const cardW = (wrap.offsetWidth - paddingLeft - (gap * (perView - 1))) / perView;

      track.style.transform = `translateX(-${current * (cardW + gap)}px)`;

      tally.textContent = `${current + 1} of ${totalPages}`;
      prevBtn.style.opacity = current === 0        ? '0.35' : '1';
      nextBtn.style.opacity = current === maxIndex ? '0.35' : '1';
    }

    nextBtn.addEventListener('click', () => {
      if (current < maxIndex) { current++; render(true); }
    });

    prevBtn.addEventListener('click', () => {
      if (current > 0) { current--; render(true); }
    });

    window.addEventListener('resize', () => {
      updatePerView();
      render(false);
    });

    updatePerView();
    render(false);
  })();
});


document.querySelectorAll('.faq-question').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const answer = this.nextElementSibling;
    const isOpen = this.getAttribute('aria-expanded') === 'true';

    // Close all open items
    document.querySelectorAll('.faq-question').forEach(function (otherBtn) {
      otherBtn.setAttribute('aria-expanded', 'false');
      otherBtn.nextElementSibling.classList.remove('open');
    });

    // Toggle clicked item
    if (!isOpen) {
      this.setAttribute('aria-expanded', 'true');
      answer.classList.add('open');
    }
  });
});

/* ═══════════════════════════════════════════════════════════════════
   GLOBAL SCROLL-REVEAL  —  mirrors explore page animation style
   • Skips pages that already have their own inline reveal system
     (western.html = .cp-reveal, camps-lodges.html = .cl-reveal)
   • Auto-applies .reveal to curated content selectors with sibling stagger
   • Manually-added .reveal--left / .reveal--right are observed too
   • Elements already in the viewport on load get .visible immediately
════════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {

  // Explore pages have their own inline reveal — don't double-trigger
  if (document.querySelector('.cp-reveal, .cl-reveal')) return;

  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  /* Show immediately if already in view, otherwise observe */
  function scheduleEl(el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
    } else {
      obs.observe(el);
    }
  }

  /* Selectors that get .reveal added automatically
     NOTE: .team-card is deliberately excluded — it lives in a horizontally
     clipped carousel, and cards beyond the first few sit outside the
     wrapper's clipped area so IntersectionObserver never sees them
     intersect, leaving them stuck at opacity:0 forever. */
  var AUTO = [
    '.section-title', '.section-heading', '.section-heading1',
    '.section-subtitle', '.section-subtitle1',
    '.intro-heading', '.intro-body',
    '.faq-heading', '.impact-heading', '.impact-subtitle', '.impact-grid',
    '.flip-card', '.why-card', '.impact-item', '.faq-item',
    '.small-group-header3', '.tp-pkg-header', '.about-section2',
  ];

  /* Card-type selectors that get sibling stagger */
  var STAGGER = ['.flip-card', '.why-card', '.impact-item', '.faq-item'];
  var DELAYS  = ['', 'reveal--delay-1', 'reveal--delay-2', 'reveal--delay-3'];

  AUTO.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      if (el.closest('header') || el.closest('footer') || el.closest('nav')) return;
      /* Skip if already has any reveal class */
      if (el.classList.contains('reveal') ||
          el.classList.contains('reveal--left') ||
          el.classList.contains('reveal--right')) return;

      el.classList.add('reveal');

      /* Stagger siblings for card-type elements */
      if (STAGGER.some(function (s) { return el.matches(s); })) {
        var idx  = Array.from(el.parentElement.children).indexOf(el);
        var d    = DELAYS[Math.min(idx, 3)];
        if (d) el.classList.add(d);
      }

      scheduleEl(el);
    });
  });

  /* Observe manually-placed .reveal--left / .reveal--right elements */
  document.querySelectorAll('.reveal--left, .reveal--right').forEach(scheduleEl);

  /* Tour-packages directional reveals:
     CSS in tour-packages.html <style> block sets the initial hidden state;
     we just need to add .visible when each column enters the viewport.      */
  [
    '.about-grid2 > .about-text2',
    '.about-grid2 > .about-image2',
    '.about-grid2-rev > .about-image2',
    '.about-grid2-rev > .about-text2',
    '.about-grid2-p2 > .about-image2',
    '.about-grid2-p2 > .about-text2',
    '.about-grid2-p37 > .about-image2',
    '.about-grid2-p37 > .about-text2',
  ].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(scheduleEl);
  });

});

// Load shared footer into every page and replace any existing <footer>
document.addEventListener('DOMContentLoaded', function () {
  fetch('footer.html')
    .then(function (res) { return res.text(); })
    .then(function (html) {
      try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const newFooter = doc.querySelector('footer');
        if (!newFooter) return;

        const existing = document.querySelector('footer');
        if (existing) {
          existing.replaceWith(newFooter);
        } else {
          document.body.appendChild(newFooter);
        }
      } catch (e) {
        console.error('Error injecting footer:', e);
      }
    })
    .catch(function (err) { console.error('Could not load footer.html', err); });
});

// ==================== SCROLL-TO-TOP BUTTON ====================
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.createElement('button');
  btn.id = 'scrollTopBtn';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
  document.body.appendChild(btn);

  window.addEventListener('scroll', function () {
    btn.classList.toggle('show', window.scrollY > 400);
  });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// ==================== CONTACT FORM → EMAIL ====================
document.addEventListener('DOMContentLoaded', function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.querySelector('#name').value;
    var email = form.querySelector('#email').value;
    var phone = form.querySelector('#phone').value;
    var interestsField = form.querySelector('#interests');
    var interests = interestsField.options[interestsField.selectedIndex].text;
    var message = form.querySelector('#message').value;

    var recipients = 'Deneen@TopNatureSafaris.com,Adam@TopNatureSafaris.com';
    var subject = 'New Safari Inquiry from ' + name;
    var body =
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      'Phone: ' + (phone || 'Not provided') + '\n' +
      "Interested In: " + interests + '\n\n' +
      'Message:\n' + message;

    window.location.href =
      'mailto:' + recipients +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  });
});
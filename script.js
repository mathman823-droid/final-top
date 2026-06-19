// ==================== TESTIMONIALS SLIDER ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log("Slider script started");

    const track = document.querySelector('.slider-track');
    const prev = document.querySelector('.slider-prev');
    const next = document.querySelector('.slider-next');

    if (!track || !prev || !next) {
        console.log("Slider elements missing");
        return;
    }

    let index = 0;
    const total = 6;   // you have 6 slides

    function move() {
        track.style.transform = `translateX(-${index * 100}%)`;
        console.log("Moved to slide", index);
    }

    prev.addEventListener('click', () => {
        index = (index - 1 + total) % total;
        move();
    });

    next.addEventListener('click', () => {
        index = (index + 1) % total;
        move();
    });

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

  const cardWidth = 370;        // 340px card + 30px gap
  let position = 0;
  const cardsPerSet = 5;

  function move() {
    carousel.style.transition = 'transform 0.6s ease';
    carousel.style.transform = `translateX(${-position * cardWidth}px)`;
  }

  // Right Arrow → Move cards to the LEFT (show next)
  if (rightArrow) {
    rightArrow.addEventListener('click', () => {
      position++;
      move();

      // Reset for infinite loop
      if (position >= cardsPerSet * 2) {
        setTimeout(() => {
          carousel.style.transition = 'none';
          position -= cardsPerSet;
          carousel.style.transform = `translateX(${-position * cardWidth}px)`;
        }, 600);
      }
    });
  }

  // Left Arrow → Move cards to the RIGHT (show previous)
  if (leftArrow) {
    leftArrow.addEventListener('click', () => {
      position--;
      move();

      // Reset for infinite loop
      if (position < 0) {
        setTimeout(() => {
          carousel.style.transition = 'none';
          position += cardsPerSet;
          carousel.style.transform = `translateX(${-position * cardWidth}px)`;
        }, 600);
      }
    });
  }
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
    const perView  = 4;
    const maxIndex = total - perView;
    const totalPages = maxIndex + 1;
    let   current  = 0;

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

    window.addEventListener('resize', () => render(false));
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
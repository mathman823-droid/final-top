// Mobile menu (your existing code - kept as is)
const menuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobileMenu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('change', function () {
    if (this.checked) {
      mobileMenu.classList.add('open');
    } else {
      mobileMenu.classList.remove('open');
    }
  });
}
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

function initMobileSlideshow() {
  if (window.innerWidth <= 768) {
    const slides = [
      document.querySelector('.img-1'),
      document.querySelector('.img-2'),
      document.querySelector('.img-3'),
      document.querySelector('.img-4'),
    ];

    let current = 0;

    // show first image
    slides[current].classList.add('active-slide');

    setInterval(() => {
      slides[current].classList.remove('active-slide');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active-slide');
    }, 5000);
  }
}

// run on load
document.addEventListener('DOMContentLoaded', initMobileSlideshow);
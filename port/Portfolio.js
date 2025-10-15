document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------
     Smooth scroll for nav (if any)
     ------------------------------ */
  document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ------------------------------
     Logo -> home with fade
     ------------------------------ */
  const logo = document.querySelector('.logo a');
  if (logo) {
    logo.addEventListener('click', e => {
      e.preventDefault();
      document.documentElement.style.transition = 'opacity 0.45s ease';
      document.documentElement.style.opacity = '0';
      setTimeout(() => { window.location.href = 'home.html'; }, 460);
    });
  }

  /* ------------------------------
     Expandable About cards
     ------------------------------ */
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const extra = btn.previousElementSibling;
      if (!extra) return;
      const opened = extra.classList.toggle('open');
      btn.textContent = opened ? 'Show Less' : 'Read More';
      // Keep focus on button for accessibility
      btn.focus();
    });
  });

  /* ------------------------------
     Certificates carousel
     ------------------------------ */
  const carousel = document.querySelector('.cert-carousel');
  const btnLeft = document.querySelector('.carousel-btn.left');
  const btnRight = document.querySelector('.carousel-btn.right');

  if (carousel && btnLeft && btnRight) {
    const updateArrows = () => {
      const tol = 2;
      btnLeft.style.opacity = carousel.scrollLeft > tol ? '1' : '0.35';
      btnRight.style.opacity = (carousel.scrollWidth - carousel.clientWidth - carousel.scrollLeft) > tol ? '1' : '0.35';
      if (carousel.scrollWidth <= carousel.clientWidth + 1) {
        btnLeft.style.display = 'none';
        btnRight.style.display = 'none';
      } else {
        btnLeft.style.display = '';
        btnRight.style.display = '';
      }
    };

    setTimeout(updateArrows, 120);

    const scrollAmount = () => Math.round(carousel.clientWidth * 0.8);

    btnLeft.addEventListener('click', () => carousel.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));
    btnRight.addEventListener('click', () => carousel.scrollBy({ left: scrollAmount(), behavior: 'smooth' }));

    carousel.addEventListener('scroll', () => window.requestAnimationFrame(updateArrows));
    carousel.setAttribute('tabindex', '0');
    carousel.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); carousel.scrollBy({ left: scrollAmount(), behavior: 'smooth' }); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); carousel.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }); }
    });

    // touch/pointer flick
    let startX = 0, isDown = false;
    carousel.addEventListener('pointerdown', e => { isDown = true; startX = e.clientX; carousel.setPointerCapture(e.pointerId); });
    carousel.addEventListener('pointerup', e => {
      if (!isDown) return;
      isDown = false;
      const dx = e.clientX - startX;
      const threshold = 40;
      if (dx < -threshold) carousel.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
      else if (dx > threshold) carousel.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });

    let resizeTimer;
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(updateArrows, 140); });
  }

  /* ------------------------------
     Lightbox for "What I've Worked With"
     ------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const workImages = Array.from(document.querySelectorAll('#worked-with .img-card img'));

  if (lightbox && lightboxImg && lightboxClose && workImages.length) {
    let currentIndex = -1;

    const openAt = (index) => {
      const img = workImages[index];
      if (!img) return;
      currentIndex = index;
      lightboxImg.src = img.src;
      lightbox.setAttribute('aria-hidden', 'false');
      lightbox.classList.add('active');
      lightboxClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImg.src = '';
      currentIndex = -1;
    };

    workImages.forEach((img, i) => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => openAt(i));
      // keyboard open when image focused + Enter or Space
      img.tabIndex = 0;
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(i); }
      });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    // keyboard support: Esc to close, arrows to navigate
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        const next = (currentIndex + 1) % workImages.length;
        openAt(next);
      }
      if (e.key === 'ArrowLeft') {
        const prev = (currentIndex - 1 + workImages.length) % workImages.length;
        openAt(prev);
      }
    });
  }

}); // DOMContentLoaded

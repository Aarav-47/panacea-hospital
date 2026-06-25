/**
 * Panacea Hospital Patna - JavaScript Interactivity
 * Author: Antigravity Code Assistant
 * Version: 1.0.0
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHeaderScroll();
  initMobileMenu();
  initSpecialtiesTabs();
  initGalleryLightbox();
  initTestimonialCarousel();
  initAppointmentForm();
});

/* ==========================================================================
   1. Theme Management (Light/Dark Mode)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  // Retrieve current theme from local storage or default to system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else if (theme === 'light') {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    } else {
      // Clean classes, let prefers-color-scheme CSS rule apply
      document.body.classList.remove('dark-theme', 'light-theme');
    }
  };

  // Initial State Setup
  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    applyTheme(prefersDark.matches ? 'dark' : 'light');
  }

  // Toggle Theme Button Listener
  themeToggle.addEventListener('click', () => {
    const isCurrentlyDark = document.body.classList.contains('dark-theme') || 
      (!document.body.classList.contains('light-theme') && prefersDark.matches);
    
    const newTheme = isCurrentlyDark ? 'light' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    showToast(`Switched to ${newTheme} theme`, 'info');
  });

  // Listen for System Theme Changes
  prefersDark.addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
}

/* ==========================================================================
   2. Header Shrink on Scroll & Active Links
   ========================================================================== */
function initHeaderScroll() {
  const header = document.getElementById('main-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  if (!header) return;

  const handleScroll = () => {
    // Add scrolled class to header
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll spy: Update active navigation link
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= (sectionTop - 200)) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run initially
}

/* ==========================================================================
   3. Mobile Navigation Menu Toggle
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!menuBtn || !navMenu) return;

  const toggleMenu = () => {
    const isOpen = navMenu.classList.contains('open');
    menuBtn.classList.toggle('active', !isOpen);
    navMenu.classList.toggle('open', !isOpen);
    menuBtn.setAttribute('aria-expanded', !isOpen);
  };

  menuBtn.addEventListener('click', toggleMenu);

  // Close mobile navigation menu on clicking any links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      navMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   4. Specialties Tab Interface
   ========================================================================== */
function initSpecialtiesTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPaneId = btn.getAttribute('aria-controls');
      const targetPane = document.getElementById(targetPaneId);

      if (!targetPane) return;

      // Reset Active Classes on Buttons
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      // Reset Active Classes on Panels
      tabPanes.forEach(pane => {
        pane.classList.remove('active');
      });

      // Set Active States on Chosen specialty
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      targetPane.classList.add('active');
    });
  });
}

/* ==========================================================================
   5. Interactive Lightbox Gallery
   ========================================================================== */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!lightbox || galleryItems.length === 0) return;

  let currentIndex = 0;

  // Array of image data objects
  const imagesData = Array.from(galleryItems).map(item => {
    const img = item.querySelector('img');
    const title = item.querySelector('.img-title');
    return {
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt'),
      title: title ? title.textContent : ''
    };
  });

  const updateLightboxImage = (index) => {
    currentIndex = index;
    const data = imagesData[currentIndex];
    lightboxImg.setAttribute('src', data.src);
    lightboxImg.setAttribute('alt', data.alt);
    lightboxCaption.textContent = data.title;
  };

  const openLightbox = (index) => {
    updateLightboxImage(index);
    lightbox.showModal();
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  };

  const closeLightbox = () => {
    lightbox.close();
    document.body.style.overflow = ''; // Resume background scrolling
  };

  const showNext = () => {
    const nextIdx = (currentIndex + 1) % imagesData.length;
    updateLightboxImage(nextIdx);
  };

  const showPrev = () => {
    const prevIdx = (currentIndex - 1 + imagesData.length) % imagesData.length;
    updateLightboxImage(prevIdx);
  };

  // Attach gallery item triggers
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.getAttribute('data-index'), 10);
      openLightbox(idx);
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const idx = parseInt(item.getAttribute('data-index'), 10);
        openLightbox(idx);
      }
    });
  });

  // Navigation and Close event triggers
  closeBtn.addEventListener('click', closeLightbox);
  nextBtn.addEventListener('click', showNext);
  prevBtn.addEventListener('click', showPrev);

  // Close lightbox on clicking outside content area
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation support
  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      showNext();
    } else if (e.key === 'ArrowLeft') {
      showPrev();
    } else if (e.key === 'Escape') {
      closeLightbox();
    }
  });
}

/* ==========================================================================
   6. Reviews Carousel (Testimonials)
   ========================================================================== */
function initTestimonialCarousel() {
  const track = document.getElementById('carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let slideInterval = null;

  // Dynamically create indicator dots
  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    if (idx === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Go to review slide ${idx + 1}`);
    dot.setAttribute('type', 'button');
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.dot');

  const updateSlidePosition = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    // Update dots indicators
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  };

  const goToSlide = (index) => {
    currentIndex = index;
    updateSlidePosition();
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlidePosition();
  };

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlidePosition();
  };

  // Nav Arrow triggers
  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
    
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }

  // Swipe gesture support for mobile touch screens
  let startX = 0;
  let endX = 0;

  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (diff > 50) {
      nextSlide();
      resetAutoplay();
    } else if (diff < -50) {
      prevSlide();
      resetAutoplay();
    }
  }, { passive: true });

  // Autoplay Logic
  const startAutoplay = () => {
    slideInterval = setInterval(nextSlide, 6000); // Shift slides every 6s
  };

  const resetAutoplay = () => {
    clearInterval(slideInterval);
    startAutoplay();
  };

  // Stop Autoplay on hover/focus to support accessibility (WCAG 2.1)
  track.addEventListener('mouseenter', () => clearInterval(slideInterval));
  track.addEventListener('mouseleave', startAutoplay);
  track.addEventListener('focusin', () => clearInterval(slideInterval));
  track.addEventListener('focusout', startAutoplay);

  startAutoplay();
}

/* ==========================================================================
   7. Interactive Appointment Booking Form
   ========================================================================== */
function initAppointmentForm() {
  const form = document.getElementById('appointment-form');
  const dateInput = document.getElementById('booking-date');

  if (!form) return;

  // Set the minimum selectable date to today (past dates disabled)
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Trigger HTML5 constraints validation report
    if (!form.checkValidity()) {
      // Loop through inputs to trigger the validation visual cues
      const inputs = form.querySelectorAll('input, select, textarea');
      inputs.forEach(input => {
        // Trigger validation check to apply `:user-invalid` pseudo-class styling
        input.dispatchEvent(new Event('input'));
      });
      showToast('Please correct the highlighted form fields.', 'error');
      return;
    }

    // Success Simulation State
    const submitBtn = form.querySelector('.form-submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Scheduling Request...';

    setTimeout(() => {
      // Reset form on completion
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;

      // Toast Success Alert
      showToast('Appointment Request Submitted! We will call you shortly to confirm.', 'success');
    }, 1500);
  });

  // Live input validation feedback listener
  const formFields = form.querySelectorAll('input, select');
  formFields.forEach(field => {
    field.addEventListener('input', () => {
      // Triggers browser checks to update pseudo selectors
      field.checkValidity();
    });
    field.addEventListener('blur', () => {
      field.checkValidity();
    });
  });
}

/* ==========================================================================
   8. Dynamic Toast Notifications
   ========================================================================== */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.classList.add('toast');
  if (type === 'error') toast.classList.add('toast-error');

  toast.innerHTML = `
    <span class="toast-msg">${message}</span>
    <button class="toast-close" aria-label="Dismiss Notification">✕</button>
  `;

  container.appendChild(toast);

  // Close toast trigger listener
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  });

  // Auto-expire toast notification after 5 seconds
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }
  }, 5000);
}

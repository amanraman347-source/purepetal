/**
 * PurePetal - Natural Skincare Brand
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initFloatingPetals();
  initButtonRipples();
  initProductFiltering();
  initProgressBars();
  
  // Remove page transition class after a short delay
  setTimeout(() => {
    document.body.classList.remove('page-transition');
  }, 700);
});

/**
 * Navbar Scroll Effect
 */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Trigger once on load in case page is already scrolled
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  }
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  
  if (!navToggle || !navLinks) return;

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    
    // Prevent scrolling when menu is open
    if (navLinks.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  // Close menu when a link is clicked
  const links = navLinks.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/**
 * Intersection Observer for Scroll Animations
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-slide-left, .animate-slide-right, .animate-scale');
  
  if (animatedElements.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

/**
 * Floating Petals Animation
 */
function initFloatingPetals() {
  const container = document.getElementById('floatingPetals');
  if (!container) return;

  const petalIcons = ['🌸', '🍃', '🌿', '✨'];
  const maxPetals = 15; // Keep it subtle and performant

  for (let i = 0; i < maxPetals; i++) {
    createPetal(container, petalIcons);
  }
}

function createPetal(container, icons) {
  const petal = document.createElement('div');
  petal.classList.add('petal');
  
  // Random icon
  petal.textContent = icons[Math.floor(Math.random() * icons.length)];
  
  // Random position, size, and animation duration
  const startPosLeft = Math.random() * 100;
  const animationDuration = 10 + Math.random() * 15; // 10s to 25s
  const delay = Math.random() * 10;
  const size = 0.8 + Math.random() * 0.7; // 0.8rem to 1.5rem
  
  petal.style.left = `${startPosLeft}%`;
  petal.style.animationDuration = `${animationDuration}s`;
  petal.style.animationDelay = `${delay}s`;
  petal.style.fontSize = `${size}rem`;
  
  container.appendChild(petal);
  
  // Recreate after animation completes to keep the flow going
  petal.addEventListener('animationend', () => {
    petal.remove();
    createPetal(container, icons);
  });
}

/**
 * Button Ripple Effect
 */
function initButtonRipples() {
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Create ripple element
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      this.appendChild(ripple);

      // Calculate position
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      // Remove after animation
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/**
 * Product Category Filtering
 */
function initProductFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const products = document.querySelectorAll('.product-card');
  
  if (filterBtns.length === 0 || products.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const category = btn.getAttribute('data-category');
      
      // Filter products
      products.forEach(product => {
        // Reset animation for re-triggering
        product.style.animation = 'none';
        product.offsetHeight; /* trigger reflow */
        product.style.animation = null;
        
        if (category === 'all' || product.getAttribute('data-category') === category) {
          product.style.display = 'block';
          // Add a subtle fade in animation
          product.classList.add('animate-on-scroll', 'visible');
        } else {
          product.style.display = 'none';
          product.classList.remove('visible');
        }
      });
    });
  });
}

/**
 * Progress Bars Animation
 */
function initProgressBars() {
  const progressFills = document.querySelectorAll('.progress-fill');
  
  if (progressFills.length === 0) return;

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-width');
        fill.style.width = `${width}%`;
        observer.unobserve(fill);
      }
    });
  }, observerOptions);

  progressFills.forEach(fill => {
    // Start at 0
    fill.style.width = '0%';
    observer.observe(fill);
  });
}

/**
 * Add To Cart Functionality
 */
window.addToCart = function(productName) {
  const toast = document.getElementById('cartToast');
  const msg = document.getElementById('cartToastMsg');
  
  if (!toast || !msg) return;
  
  msg.textContent = `${productName} added to cart!`;
  toast.classList.add('show');
  
  // Create ripple effect on button manually
  const btn = event.currentTarget;
  if (btn) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.width = ripple.style.height = '100px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.transform = 'translate(-50%, -50%) scale(0)';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }
  
  // Hide toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
};

// ===== SORAFARM LANDING PAGE — SCRIPT.JS =====

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ===== INTERSECTION OBSERVER (Scroll Animations) =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
});

document.querySelectorAll('[data-animate]').forEach((el, i) => {
  el.dataset.delay = (i % 5) * 100;
  observer.observe(el);
});

// ===== STAGGERED CARD ANIMATIONS =====
const cardSelectors = [
  '.market-card', '.adv-item', '.project-info-card',
  '.roi-card', '.proc-card', '.hv-item', '.tl-item',
  '.cta-feat'
];

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '0';
      entry.target.style.transform = 'translateY(24px)';
      
      const siblings = Array.from(entry.target.parentElement.children);
      const index = siblings.indexOf(entry.target);
      
      setTimeout(() => {
        entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, index * 100);
      
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

cardSelectors.forEach(selector => {
  document.querySelectorAll(selector).forEach(card => {
    card.style.opacity = '0';
    cardObserver.observe(card);
  });
});

// ===== ROI TAB SWITCHER =====
function switchTab(tab) {
  // Update tabs
  document.querySelectorAll('.roi-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  
  // Update content
  document.querySelectorAll('.roi-content').forEach(c => c.classList.add('hidden'));
  document.getElementById('roi-' + tab).classList.remove('hidden');
  
  // Re-animate bars in new tab
  document.querySelectorAll('#roi-' + tab + ' .rc-bar-fill').forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.width = width;
    }, 100);
  });

  // Re-animate new card items
  document.querySelectorAll('#roi-' + tab + ' .roi-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 80);
  });
}

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const duration = 2000;
  const start = performance.now();
  const isFloat = el.dataset.float === 'true';
  
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    
    el.textContent = isFloat 
      ? value.toFixed(1).replace('.', ',')
      : Math.round(value).toLocaleString('vi-VN');
    
    if (progress < 1) requestAnimationFrame(update);
  }
  
  requestAnimationFrame(update);
}

// Observe number elements
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

// ===== SMOOTH ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link:not(.nav-cta)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(link => {
        link.style.color = '';
        link.style.background = '';
        if (link.getAttribute('href') === '#' + id) {
          link.style.color = '#1A1A1A';
          link.style.background = 'rgba(245, 200, 0, 0.2)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

// ===== BAR ANIMATION ON SCROLL =====
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.rc-bar-fill');
      fills.forEach(fill => {
        const w = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => { fill.style.width = w; }, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.roi-grid').forEach(grid => barObserver.observe(grid));

// ===== TABLE ROW HOVER EFFECT =====
document.querySelectorAll('.inv-table tbody tr:not(.inv-total), .nt-table tbody tr').forEach(row => {
  row.style.cursor = 'default';
});

// ===== PARALLAX ON HERO =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroImg = document.querySelector('.hero-img-circle');
  if (heroImg && scrollY < window.innerHeight) {
    heroImg.style.transform = `translateY(${scrollY * 0.08}px)`;
  }
});

// ===== DONUT CHART ANIMATION =====
const donutSegs = document.querySelectorAll('.donut-seg');
const donutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      donutSegs.forEach((seg, i) => {
        seg.style.transition = 'stroke-dashoffset 1s ease ' + (i * 0.15) + 's';
      });
      donutObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const donut = document.getElementById('inv-donut');
if (donut) donutObserver.observe(donut);

// ===== FLOATING CARDS MOUSE PARALLAX =====
document.addEventListener('mousemove', (e) => {
  const cards = document.querySelectorAll('.floating-card');
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  
  cards.forEach((card, i) => {
    const factor = (i + 1) * 6;
    card.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
});

// ===== PAGE LOAD ANIMATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Trigger hero animations immediately
  const heroElements = document.querySelectorAll('.hero [data-animate]');
  heroElements.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 200 + i * 200);
  });
});

// ===== SCROLL PROGRESS INDICATOR =====
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed;
  top: 0; left: 0;
  height: 3px;
  background: linear-gradient(90deg, #F5C800, #E8915A);
  z-index: 9999;
  transition: width 0.1s linear;
  width: 0;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const pct = (scrollTop / docHeight) * 100;
  progressBar.style.width = pct + '%';
});

// ===== BACK TO TOP BUTTON =====
const backTopBtn = document.createElement('button');
backTopBtn.innerHTML = '↑';
backTopBtn.title = 'Lên đầu trang';
backTopBtn.style.cssText = `
  position: fixed;
  bottom: 32px; right: 32px;
  width: 48px; height: 48px;
  background: #F5C800;
  color: #1A1A1A;
  border: none;
  border-radius: 50%;
  font-size: 1.3rem;
  font-weight: 900;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(245,200,0,0.4);
  opacity: 0;
  transform: translateY(16px);
  transition: all 0.3s;
  z-index: 999;
  font-family: 'Be Vietnam Pro', sans-serif;
`;
document.body.appendChild(backTopBtn);

backTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backTopBtn.style.opacity = '1';
    backTopBtn.style.transform = 'translateY(0)';
  } else {
    backTopBtn.style.opacity = '0';
    backTopBtn.style.transform = 'translateY(16px)';
  }
});

backTopBtn.addEventListener('mouseenter', () => {
  backTopBtn.style.transform = 'translateY(-3px) scale(1.1)';
  backTopBtn.style.boxShadow = '0 8px 30px rgba(245,200,0,0.6)';
});

backTopBtn.addEventListener('mouseleave', () => {
  backTopBtn.style.transform = 'translateY(0) scale(1)';
  backTopBtn.style.boxShadow = '0 4px 20px rgba(245,200,0,0.4)';
});

// ===== IMAGE CAROUSEL =====
const carouselInner = document.getElementById('carousel');
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.dot');
let carouselInterval;

if (carouselInner && slides.length > 0) {
  function showSlide(index) {
    if (index >= slides.length) slideIndex = 0;
    if (index < 0) slideIndex = slides.length - 1;
    
    carouselInner.style.transform = `translateX(-${slideIndex * 100}%)`;
    
    dots.forEach(dot => dot.classList.remove('active'));
    if(dots[slideIndex]) dots[slideIndex].classList.add('active');
  }

  function moveSlide(step) {
    slideIndex += step;
    showSlide(slideIndex);
    resetInterval();
  }

  window.currentSlide = function(index) {
    slideIndex = index;
    showSlide(slideIndex);
    resetInterval();
  }

  function startInterval() {
    carouselInterval = setInterval(() => {
      moveSlide(1);
    }, 4000);
  }

  function resetInterval() {
    clearInterval(carouselInterval);
    startInterval();
  }

  document.getElementById('prevBtn')?.addEventListener('click', () => moveSlide(-1));
  document.getElementById('nextBtn')?.addEventListener('click', () => moveSlide(1));

  startInterval();
}

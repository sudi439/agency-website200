// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

function closeMenu() {
  hamburger.classList.remove('active');
  navLinks.classList.remove('active');
}

document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    closeMenu();
  }
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ===== JOB FILTERING =====
const filterButtons = document.querySelectorAll('.filter-btn');
const jobCards = document.querySelectorAll('.job-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    jobCards.forEach(card => {
      if (filter === 'all') {
        card.classList.remove('hidden');
      } else {
        if (card.dataset.category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      }
    });
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const requiredFields = contactForm.querySelectorAll('[required]');
    let allFilled = true;
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        allFilled = false;
        field.style.borderColor = '#ef4444';
        setTimeout(() => { field.style.borderColor = '#1a1d22'; }, 2000);
      }
    });

    if (!allFilled) {
      alert('Please fill in all required fields.');
      return;
    }

    const btn = contactForm.querySelector('button');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Application Submitted!';
      btn.style.background = '#22c55e';

      contactForm.reset();

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        btn.style.background = '#f59e0b';
      }, 3500);
    }, 1800);
  });
}

// ===== 2D MAP INTERACTIVITY =====
const mapContainer = document.getElementById('heroMap');
const mapTooltip = document.getElementById('mapTooltip');
const mapDots = document.querySelectorAll('.map-dot');

// Country data for tooltips
const countryData = {
  'map-dot-uae': { name: 'UAE', city: 'Dubai', jobs: 120 },
  'map-dot-saudi': { name: 'Saudi Arabia', city: 'Riyadh', jobs: 95 },
  'map-dot-qatar': { name: 'Qatar', city: 'Doha', jobs: 60 },
  'map-dot-kuwait': { name: 'Kuwait', city: 'Kuwait City', jobs: 45 },
  'map-dot-oman': { name: 'Oman', city: 'Muscat', jobs: 30 },
  'map-dot-bahrain': { name: 'Bahrain', city: 'Manama', jobs: 25 },
  'map-dot-uk': { name: 'United Kingdom', city: 'London', jobs: 40 },
  'map-dot-malaysia': { name: 'Malaysia', city: 'Kuala Lumpur', jobs: 50 },
};

mapDots.forEach(dot => {
  dot.addEventListener('mouseenter', (e) => {
    // Get country class (second class on the dot)
    const classes = dot.classList;
    let countryClass = '';
    for (const cls of classes) {
      if (cls.startsWith('map-dot-')) {
        countryClass = cls;
        break;
      }
    }
    
    const data = countryData[countryClass];
    if (data) {
      mapTooltip.innerHTML = `
        <strong>${data.city}, ${data.name}</strong>
        <br><span style="color:#f59e0b;font-size:0.75rem;">${data.jobs}+ Open Jobs</span>
      `;
      mapTooltip.classList.add('visible');
      
      // Scale up the dot
      const currentR = parseFloat(dot.getAttribute('r'));
      dot.setAttribute('r', currentR * 1.6);
    }
  });

  dot.addEventListener('mousemove', (e) => {
    const rect = mapContainer.getBoundingClientRect();
    mapTooltip.style.left = (e.clientX - rect.left) + 'px';
    mapTooltip.style.top = (e.clientY - rect.top - 10) + 'px';
  });

  dot.addEventListener('mouseleave', () => {
    mapTooltip.classList.remove('visible');
    // Reset dot size based on country
    const classes = dot.classList;
    let originalSize = 5;
    if (classes.contains('map-dot-uae') || classes.contains('map-dot-saudi') || classes.contains('map-dot-uk')) {
      originalSize = 6;
    } else if (classes.contains('map-dot-qatar') || classes.contains('map-dot-kuwait') || classes.contains('map-dot-malaysia')) {
      originalSize = 5;
    } else {
      originalSize = 4;
    }
    dot.setAttribute('r', originalSize);
  });

  dot.addEventListener('click', () => {
    const jobsSection = document.getElementById('jobs');
    if (jobsSection) {
      jobsSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.service-card, .job-card, .country-card, .testimonial-card, .step, .contact-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(25px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

console.log('🌍 GlobalPath Foreign Employment Agency — Ready!');
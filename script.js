// ========== SMOOTH SCROLLING & NAVIGATION ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ========== NAVBAR EFFECTS ==========
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.2)';
  } else {
    navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
  }
});

// ========== ACTIVE NAV LINK HIGHLIGHTING ==========
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.style.color = '#3b82f6';
    } else {
      link.style.color = '#cbd5e1';
    }
  });
});

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'slideUp 0.6s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe skill badges
document.querySelectorAll('.skill-badge').forEach(el => {
  observer.observe(el);
});

// Observe project cards
document.querySelectorAll('.project-card').forEach(el => {
  observer.observe(el);
});

// Observe stat cards
document.querySelectorAll('.stat-card').forEach(el => {
  observer.observe(el);
});

// ========== SKILL BADGE HOVER EFFECTS ==========
const skillBadges = document.querySelectorAll('.skill-badge');
skillBadges.forEach(badge => {
  badge.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
    this.style.background = '#3b82f6';
    this.style.color = 'white';
  });

  badge.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
    this.style.background = 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))';
    this.style.color = '#f1f5f9';
  });
});

// ========== PROJECT CARD HOVER EFFECTS ==========
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px)';
    this.style.borderColor = '#3b82f6';
    this.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.2)';
  });

  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.borderColor = '#334155';
    this.style.boxShadow = 'none';
  });
});

// ========== CONTACT ITEM HOVER EFFECTS ==========
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach(item => {
  item.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
    this.style.borderColor = '#3b82f6';
    this.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.15)';
  });

  item.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.borderColor = '#334155';
    this.style.boxShadow = 'none';
  });
});

// ========== SOCIAL ICON HOVER EFFECTS ==========
const socialIcons = document.querySelectorAll('.social-icons a');
socialIcons.forEach(icon => {
  icon.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-8px)';
    this.style.background = '#3b82f6';
    this.style.color = 'white';
    this.style.borderColor = '#3b82f6';
    this.style.boxShadow = '0 15px 30px rgba(59, 130, 246, 0.3)';
  });

  icon.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.background = '#1e293b';
    this.style.color = '#3b82f6';
    this.style.borderColor = '#334155';
    this.style.boxShadow = 'none';
  });
});

// ========== BUTTON HOVER EFFECTS ==========
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px)';
  });

  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// ========== STAT CARD HOVER EFFECTS ==========
const statCards = document.querySelectorAll('.stat-card');
statCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
    this.style.borderColor = '#3b82f6';
    this.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.2)';
  });

  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.borderColor = '#334155';
    this.style.boxShadow = 'none';
  });
});

// ========== SKILL CATEGORY HOVER EFFECTS ==========
const skillCategories = document.querySelectorAll('.skill-category');
skillCategories.forEach(category => {
  category.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px)';
    this.style.borderColor = '#8b5cf6';
    this.style.boxShadow = '0 15px 40px rgba(139, 92, 246, 0.2)';
  });

  category.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.borderColor = '#334155';
    this.style.boxShadow = 'none';
  });
});

// ========== EDUCATION ITEM HOVER EFFECTS ==========
const educationItems = document.querySelectorAll('.education-item');
educationItems.forEach(item => {
  item.addEventListener('mouseenter', function() {
    this.style.transform = 'translateX(10px)';
    this.style.borderLeftColor = '#8b5cf6';
    this.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.15)';
  });

  item.addEventListener('mouseleave', function() {
    this.style.transform = 'translateX(0)';
    this.style.borderLeftColor = '#3b82f6';
    this.style.boxShadow = 'none';
  });
});

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', () => {
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.animation = 'slideUp 0.8s ease-out';
  }
});

// ========== DEFINE SLIDEUP ANIMATION ==========
const style = document.createElement('style');
style.textContent = `
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(30px);
    }
  }

  @keyframes bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(10px);
    }
  }
`;
document.head.appendChild(style);

// ========== SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.5rem;
  display: none;
  z-index: 999;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.style.display = 'flex';
    scrollTopBtn.style.alignItems = 'center';
    scrollTopBtn.style.justifyContent = 'center';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

scrollTopBtn.addEventListener('mouseenter', function() {
  this.style.transform = 'translateY(-5px)';
  this.style.boxShadow = '0 12px 35px rgba(59, 130, 246, 0.4)';
});

scrollTopBtn.addEventListener('mouseleave', function() {
  this.style.transform = 'translateY(0)';
  this.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.3)';
});

// ========== FORM VALIDATION (Future Use) ==========
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    // Add form submission logic here
    alert('Thank you for reaching out! I\'ll get back to you soon.');
    this.reset();
  });
}

console.log('Portfolio loaded successfully! ✨');

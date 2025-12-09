// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const body = document.body;

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = 'auto';
        }
    });
}

// Close mobile menu when link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        body.style.overflow = 'auto';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        body.style.overflow = 'auto';
    }
});

// Blog Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const blogCards = document.querySelectorAll('.blog-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        blogCards.forEach(card => {
            if (filter === 'all') {
                card.classList.remove('hidden');
            } else {
                const category = card.getAttribute('data-category');
                if (category === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            }
        });
    });
});

// Smooth Scroll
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

// Detect touch device
function isTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

// Add touch-friendly class to body
if (isTouchDevice()) {
    body.classList.add('touch-device');
}

// Form Submission Handlers (volunteer form removed)

// Contact Form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت.');
        this.reset();
    });
}

// Comment Form
const commentForm = document.querySelector('.comment-form');
if (commentForm) {
    commentForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('شكراً على تعليقك! سيتم عرضه بعد المراجعة.');
        this.reset();
    });
}

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('شكراً للاشتراك في النشرة البريدية!');
        this.reset();
    });
}

// Add scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe team cards, event cards, and blog cards
document.querySelectorAll('.team-card, .event-card, .blog-card, .testimonial-card, .opportunity-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease';
    observer.observe(el);
});

// Navigation active state
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });

    // Sticky navbar shadow
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 0) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    }
});

// Button click handlers
const primaryBtns = document.querySelectorAll('.btn-primary');
primaryBtns.forEach(btn => {
    if (btn.textContent.includes('تعرف أكثر') || btn.textContent.includes('شاهد الفعاليات')) {
        btn.addEventListener('click', function () {
            const target = this.textContent.includes('تعرف أكثر') ? '#about' : '#events';
            document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
        });
    } else if (btn.textContent.includes('سجل الآن')) {
        btn.addEventListener('click', function () {
            document.querySelector('#events').scrollIntoView({ behavior: 'smooth' });
        });
    }
});

// Opportunity buttons
const opportunityBtns = document.querySelectorAll('.opportunity-card .btn');
opportunityBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector('.registration-form').scrollIntoView({ behavior: 'smooth' });
    });
});

// Comment like functionality
const commentBtns = document.querySelectorAll('.comment-btn');
commentBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (this.textContent.includes('أعجبني')) {
            this.style.color = 'var(--primary-color)';
            this.textContent = '✓ أعجبك';
        } else if (this.textContent.includes('رد')) {
            alert('سيتم فتح نموذج الرد قريباً');
        }
    });
});

// Add active class to nav link on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 50) {
        navbar.style.background = 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)';
    }
});

// Gallery items click
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', function () {
        alert('اضغط على الصورة لمشاهدة المزيد من التفاصيل');
    });
});

// Testimonial rating interaction
const testimonialRatings = document.querySelectorAll('.testimonial-rating');
testimonialRatings.forEach(rating => {
    const stars = rating.querySelectorAll('i');
    stars.forEach((star, index) => {
        star.style.cursor = 'pointer';
        star.addEventListener('mouseenter', () => {
            stars.forEach((s, i) => {
                if (i <= index) {
                    s.style.color = '#FFD700';
                } else {
                    s.style.color = '#ddd';
                }
            });
        });
    });
    rating.addEventListener('mouseleave', () => {
        stars.forEach(star => {
            star.style.color = 'var(--accent-color)';
        });
    });
});

// Read more click
const readMoreLinks = document.querySelectorAll('.read-more');
readMoreLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        alert('سيتم فتح المقالة الكاملة قريباً');
    });
});

console.log('Website loaded successfully!');

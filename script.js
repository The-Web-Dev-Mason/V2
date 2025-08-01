// Mobile menu functionality
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        mobileMenuBtn.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// Create floating bubbles
function createBubbles() {
    const bubblesContainer = document.getElementById('bubbles');
    
    setInterval(() => {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        const size = Math.random() * 60 + 20;
        const left = Math.random() * window.innerWidth;
        const animationDuration = Math.random() * 10 + 10;
        
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = left + 'px';
        bubble.style.animationDuration = animationDuration + 's';
        
        bubblesContainer.appendChild(bubble);
        
        setTimeout(() => {
            bubble.remove();
        }, animationDuration * 1000);
    }, 3000);
}

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(41, 128, 185, 0.95)';
    } else {
        navbar.style.background = 'linear-gradient(90deg, #3498db, #2980b9)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .feature-item, .contact-item').forEach(el => {
    observer.observe(el);
});

// Initialize bubbles
createBubbles();

// Add some interactive hover effects
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Simple Carousel Functionality
document.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
      dots[i].classList.toggle('active', i === index);
    });
    current = index;
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => showSlide(i));
  });

  setInterval(() => {
    showSlide((current + 1) % slides.length);
  }, 4000); // Change slide every 4 seconds
});

// Reviews Slider Functionality
document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.reviews-track');
    const slides = track ? Array.from(track.children) : [];
    const nextButton = document.querySelector('.review-next');
    const prevButton = document.querySelector('.review-prev');
    const dotsContainer = document.querySelector('.reviews-dots');
    
    if (track && slides.length > 0) {
        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dotsContainer.appendChild(dot);
        });

        const dots = Array.from(dotsContainer.children);
        let currentSlide = 0;
        const slideWidth = slides[0].getBoundingClientRect().width;

        // Arrange slides next to each other
        const setSlidePosition = () => {
            slides.forEach((slide, index) => {
                slide.style.transform = `translateX(${index * slideWidth}px)`;
            });
        };
        
        setSlidePosition();

        const moveToSlide = (targetIndex) => {
            if (targetIndex < 0) targetIndex = slides.length - 1;
            if (targetIndex >= slides.length) targetIndex = 0;
            
            const moveAmount = targetIndex * -slideWidth;
            track.style.transform = `translateX(${moveAmount}px)`;
            
            // Update active dot
            dots.forEach(dot => dot.classList.remove('active'));
            dots[targetIndex].classList.add('active');
            
            currentSlide = targetIndex;
        };

        // Click handlers for navigation
        if (nextButton) {
            nextButton.addEventListener('click', () => moveToSlide(currentSlide + 1));
        }
        if (prevButton) {
            prevButton.addEventListener('click', () => moveToSlide(currentSlide - 1));
        }
        
        // Click handlers for dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => moveToSlide(index));
        });

        // Auto-advance slides every 5 seconds
        setInterval(() => {
            moveToSlide(currentSlide + 1);
        }, 5000);

        // Mobile touch support
        let touchStartX = 0;
        let touchEndX = 0;

        track.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, false);

        track.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, false);

        const handleSwipe = () => {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swiped left
                    moveToSlide(currentSlide + 1);
                } else {
                    // Swiped right
                    moveToSlide(currentSlide - 1);
                }
            }
        };

        // Recalculate positions on window resize
        window.addEventListener('resize', () => {
            const newSlideWidth = slides[0].getBoundingClientRect().width;
            if (newSlideWidth !== slideWidth) {
                setSlidePosition();
                moveToSlide(currentSlide);
            }
        });
    }

    // Add any additional initialization code here
    console.log('Rush Green Laundry website loaded successfully!');
});
// DOM Elements
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const menuTabs = document.querySelectorAll('.menu-tab');
const menuItems = document.querySelectorAll('.menu-item-card');
const animateElements = document.querySelectorAll('.animate-on-scroll');
const contactForm = document.querySelector('.contact-form');

// Hero Video Handler
function initHeroVideo() {
    const video = document.getElementById('heroVideo');
    const fallback = document.getElementById('heroFallback');
    const playBtn = document.getElementById('heroPlayBtn');
    const heroSection = document.querySelector('.hero');

    if (!video || !fallback) return;

    let videoLoaded = false;
    let autoplayBlocked = false;

    // Video successfully loaded
    video.addEventListener('loadeddata', () => {
        videoLoaded = true;
        console.log('Hero video loaded successfully');
    });

    // Video playing
    video.addEventListener('playing', () => {
        if (playBtn) playBtn.classList.remove('visible');
        if (fallback) fallback.classList.remove('visible');
    });

    // Video paused (might indicate autoplay was blocked)
    video.addEventListener('pause', () => {
        if (!video.ended && !video.paused) {
            // Autoplay might have been blocked
            autoplayBlocked = true;
            if (playBtn) playBtn.classList.add('visible');
        }
    });

    // Video error - show fallback
    video.addEventListener('error', (e) => {
        console.error('Hero video error:', e);
        showFallback();
    });

    // Try to play video
    function tryPlayVideo() {
        const playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Autoplay started successfully
                videoLoaded = true;
                if (playBtn) playBtn.classList.remove('visible');
                if (fallback) fallback.classList.remove('visible');
            }).catch(error => {
                // Autoplay was prevented
                console.log('Autoplay prevented, showing play button:', error);
                autoplayBlocked = true;
                showFallback();
            });
        }
    }

    // Show fallback image
    function showFallback() {
        if (heroSection) heroSection.classList.add('video-failed');
        if (fallback) fallback.classList.add('visible');
        if (playBtn) playBtn.classList.add('visible');
    }

    // Manual play button click
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            video.muted = false; // Unmute on manual play
            video.play().then(() => {
                playBtn.classList.remove('visible');
                fallback.classList.remove('visible');
            }).catch(err => {
                console.error('Manual play failed:', err);
            });
        });
    }

    // Start video loading and playback attempt
    video.load();

    // Wait for video to load, then try to play
    if (video.readyState >= 3) {
        tryPlayVideo();
    } else {
        video.addEventListener('canplay', () => {
            tryPlayVideo();
        }, { once: true });
    }

    // Timeout fallback - if video doesn't load in 5 seconds, show image
    setTimeout(() => {
        if (!videoLoaded) {
            console.log('Video load timeout, showing fallback');
            showFallback();
        }
    }, 5000);
}

// Theme Toggle
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// Mobile Navigation
function toggleNav() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function closeNav() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
}

// Smooth Scrolling
function smoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    const navHeight = navbar.offsetHeight;
    const targetPosition = targetSection.offsetTop - navHeight;

    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });

    closeNav();
}

// Active Navigation Link on Scroll
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + navbar.offsetHeight + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Scroll Animations (Intersection Observer)
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// Menu Filtering
let activeFilters = [];
let activeCategory = 'all';

function filterMenu(e) {
    // Handle category tabs
    if (e.target.classList.contains('menu-tab')) {
        menuTabs.forEach(tab => tab.classList.remove('active'));
        e.target.classList.add('active');
        activeCategory = e.target.dataset.category;
    }

    // Handle filter buttons
    if (e.target.classList.contains('filter-btn') || e.target.closest('.filter-btn')) {
        const filterBtn = e.target.classList.contains('filter-btn') ? e.target : e.target.closest('.filter-btn');
        const filter = filterBtn.dataset.filter;

        if (activeFilters.includes(filter)) {
            activeFilters = activeFilters.filter(f => f !== filter);
            filterBtn.classList.remove('active');
        } else {
            activeFilters.push(filter);
            filterBtn.classList.add('active');
        }
    }

    applyFilters();
}

function applyFilters() {
    menuItems.forEach(item => {
        const category = item.dataset.category;
        const tags = item.dataset.tags.split(' ');

        // Check category match
        const categoryMatch = activeCategory === 'all' || category === activeCategory;

        // Check filter match (if filters are active, item must have ALL selected tags)
        const filterMatch = activeFilters.length === 0 ||
                           activeFilters.every(filter => tags.includes(filter));

        if (categoryMatch && filterMatch) {
            item.style.display = 'flex';
            // Trigger reflow for animation
            item.offsetHeight;
            item.classList.add('animated');
        } else {
            item.style.display = 'none';
            item.classList.remove('animated');
        }
    });

    // Show/hide no results message
    const visibleItems = document.querySelectorAll('.menu-item-card[style="display: flex;"]');
    let noResults = document.querySelector('.no-results');

    if (visibleItems.length === 0) {
        if (!noResults) {
            noResults = document.createElement('div');
            noResults.className = 'no-results animate-on-scroll animated';
            noResults.innerHTML = `
                <div class="no-results-content">
                    <i class="fas fa-utensils"></i>
                    <p>No dishes match your current filters. Try adjusting your selection.</p>
                </div>
            `;
            document.querySelector('.menu-grid').appendChild(noResults);
        }
    } else if (noResults) {
        noResults.remove();
    }
}

// Calorie Toggle
function toggleCalories() {
    const calorieToggle = document.getElementById('calorieToggle');
    const calorieText = calorieToggle.querySelector('span');
    const calories = document.querySelectorAll('.dish-calories');

    calorieToggle.classList.toggle('active');

    if (calorieToggle.classList.contains('active')) {
        calorieText.textContent = 'Hide Calories';
        calories.forEach(cal => cal.classList.add('visible'));
    } else {
        calorieText.textContent = 'Show Calories';
        calories.forEach(cal => cal.classList.remove('visible'));
    }
}

// Vibe Section - Day/Night Toggle and Carousel
let currentSlide = 0;
let currentVibeTime = 'day';
let currentOccasion = 'all';
let carouselInterval;

// Guest Counter for Event Form
function initGuestCounter() {
    const guestInput = document.getElementById('guestCount');
    const minusBtn = document.querySelector('.guest-btn.minus');
    const plusBtn = document.querySelector('.guest-btn.plus');
    const rangeFill = document.querySelector('.range-fill');

    if (!guestInput || !minusBtn || !plusBtn) return;

    const minGuests = parseInt(guestInput.min) || 10;
    const maxGuests = parseInt(guestInput.max) || 200;

    function updateRange() {
        const value = parseInt(guestInput.value) || minGuests;
        const percentage = ((value - minGuests) / (maxGuests - minGuests)) * 100;
        rangeFill.style.width = `${Math.min(percentage, 100)}%`;
    }

    minusBtn.addEventListener('click', () => {
        const currentValue = parseInt(guestInput.value) || minGuests;
        if (currentValue > minGuests) {
            guestInput.value = currentValue - 5;
            updateRange();
        }
    });

    plusBtn.addEventListener('click', () => {
        const currentValue = parseInt(guestInput.value) || minGuests;
        if (currentValue < maxGuests) {
            guestInput.value = currentValue + 5;
            updateRange();
        }
    });

    guestInput.addEventListener('input', updateRange);
    updateRange();
}

// Event Form Handler
function initEventForm() {
    const eventForm = document.getElementById('eventForm');
    if (!eventForm) return;

    eventForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(eventForm);
        const eventData = Object.fromEntries(formData.entries());

        // Get checkbox values
        const serviceOptions = formData.getAll('service');
        eventData.services = serviceOptions;

        // Validate guest count
        const guestCount = parseInt(eventData.guestCount);
        if (guestCount < 10) {
            alert('We require a minimum of 10 guests for private events.');
            return;
        }

        // Show success message
        alert(`Thank you for your event inquiry!\n\nEvent Type: ${eventData.eventName}\nGuests: ${guestCount}\n\nOur event coordinator will contact you within 24 hours to discuss your special occasion.`);

        // Reset form
        eventForm.reset();

        // Reset range fill
        const rangeFill = document.querySelector('.range-fill');
        if (rangeFill) {
            rangeFill.style.width = '10%';
        }
    });
}

function initVibeSection() {
    const vibeToggles = document.querySelectorAll('.vibe-toggle');
    const occasionTags = document.querySelectorAll('.occasion-tag');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const indicators = document.querySelectorAll('.indicator');

    if (!vibeToggles.length) return;

    // Day/Night Toggle
    vibeToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            vibeToggles.forEach(t => t.classList.remove('active'));
            toggle.classList.add('active');
            currentVibeTime = toggle.dataset.time;
            updateCarousel();
        });
    });

    // Occasion Tags
    occasionTags.forEach(tag => {
        tag.addEventListener('click', () => {
            occasionTags.forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            currentOccasion = tag.dataset.occasion;
            updateCarousel();
        });
    });

    // Carousel Navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToSlide(currentSlide - 1);
            resetAutoPlay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToSlide(currentSlide + 1);
            resetAutoPlay();
        });
    }

    // Indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
            resetAutoPlay();
        });
    });

    // Initialize carousel
    updateCarousel();
    startAutoPlay();
}

function getFilteredSlides() {
    const allSlides = document.querySelectorAll('.carousel-slide');
    return Array.from(allSlides).filter(slide => {
        const slideTime = slide.dataset.time;
        const slideOccasion = slide.dataset.occasion;

        const timeMatch = slideTime === currentVibeTime;
        const occasionMatch = currentOccasion === 'all' ||
                              slideOccasion === 'all' ||
                              slideOccasion === currentOccasion;

        return timeMatch && occasionMatch;
    });
}

function updateCarousel() {
    const filteredSlides = getFilteredSlides();
    const indicators = document.querySelectorAll('.indicator');

    if (filteredSlides.length === 0) return;

    // Reset current slide if out of bounds
    if (currentSlide >= filteredSlides.length) {
        currentSlide = 0;
    }

    // Hide all slides
    document.querySelectorAll('.carousel-slide').forEach(slide => {
        slide.classList.remove('active');
    });

    // Show filtered slides
    filteredSlides.forEach((slide, index) => {
        if (index === currentSlide) {
            slide.classList.add('active');
        }
    });

    // Update indicators
    indicators.forEach((indicator, index) => {
        if (index < filteredSlides.length) {
            indicator.style.display = 'block';
            if (index === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        } else {
            indicator.style.display = 'none';
        }
    });
}

function goToSlide(index) {
    const filteredSlides = getFilteredSlides();
    if (filteredSlides.length === 0) return;

    if (index < 0) {
        currentSlide = filteredSlides.length - 1;
    } else if (index >= filteredSlides.length) {
        currentSlide = 0;
    } else {
        currentSlide = index;
    }

    updateCarousel();
}

function startAutoPlay() {
    carouselInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
    }, 5000);
}

function resetAutoPlay() {
    clearInterval(carouselInterval);
    startAutoPlay();
}

// Navbar Scroll Effect
function handleNavbarScroll() {
    if (window.scrollY > 100) {
        navbar.style.background = 'var(--bg-color)';
        navbar.style.boxShadow = 'var(--shadow-lg)';
    } else {
        navbar.style.boxShadow = 'var(--shadow)';
    }
}

// Contact Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const formData = new FormData(e.target);
    
    // Show success message (in real app, send to server)
    alert('Thank you for your reservation request! We will contact you shortly to confirm.');
    
    // Reset form
    e.target.reset();
}

// Parallax Effect for Hero Video
function handleParallax() {
    const hero = document.querySelector('.hero');
    const heroVideo = document.querySelector('.hero-video');
    const scrolled = window.scrollY;
    const heroHeight = hero.offsetHeight;

    if (scrolled < heroHeight) {
        // Parallax effect - video moves slower than scroll
        const parallaxSpeed = 0.5;
        const offset = scrolled * parallaxSpeed;
        heroVideo.style.transform = `translate(-50%, calc(-50% + ${offset}px))`;

        // Fade out hero content on scroll
        const heroContent = document.querySelector('.hero-content');
        const opacity = 1 - (scrolled / (heroHeight * 0.5));
        if (opacity > 0) {
            heroContent.style.opacity = opacity;
        }
    }
}

// Event Listeners
function initEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Mobile navigation
    navToggle.addEventListener('click', toggleNav);

    // Smooth scrolling for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });

    // Menu filtering - use event delegation
    const menuControls = document.querySelector('.menu-controls');
    if (menuControls) {
        menuControls.addEventListener('click', filterMenu);
    }

    // Calorie toggle
    const calorieToggle = document.getElementById('calorieToggle');
    if (calorieToggle) {
        calorieToggle.addEventListener('click', toggleCalories);
    }

    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Scroll events
    window.addEventListener('scroll', () => {
        updateActiveNav();
        handleNavbarScroll();
        handleParallax();
    });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initEventListeners();
    initScrollAnimations();
    initVibeSection();
    initGuestCounter();
    initEventForm();
    initHeroVideo();
    updateActiveNav();
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        closeNav();
    }, 250);
});

/**
 * Main JavaScript
 * Handles navbar active state, animations, and general interactions
 */
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============================================
    // Active Nav Link Based on Current Page
    // ============================================
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // ============================================
    // Smooth reveal on scroll (Intersection Observer)
    // ============================================
    const revealElements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Add a staggered delay
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    } else {
        // Fallback: show all elements
        revealElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }

    // ============================================
    // Navbar auto-close on mobile after link click
    // ============================================
    const navCollapse = document.getElementById('mainNav');
    if (navCollapse) {
        const navLinksClick = navCollapse.querySelectorAll('.nav-link');
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse, { toggle: false });

        navLinksClick.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 992) {
                    bsCollapse.hide();
                }
            });
        });
    }

    // ============================================
    // Navbar background change on scroll (enhancement)
    // ============================================
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.08)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.06)';
        }
        
        lastScroll = currentScroll;
    }, { passive: true });

    console.log('🐆 Serengeti Pride Group — Website loaded successfully!');
});

/**
 * Back to Top Button
 * Shows/hides based on scroll position with smooth scroll
 */
(function() {
    const btn = document.getElementById('backToTop');
    let lastScrollY = 0;

    // Show/hide button
    function toggleButton() {
        const currentScrollY = window.scrollY;
        
        // Show after scrolling down 300px
        if (currentScrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
        
        lastScrollY = currentScrollY;
    }

    // Smooth scroll to top
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Throttled scroll listener for performance
    let ticking = false;
    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                toggleButton();
                ticking = false;
            });
            ticking = true;
        }
    }

    // Event listeners
    window.addEventListener('scroll', onScroll, { passive: true });
    btn.addEventListener('click', scrollToTop);

    // Initial check
    toggleButton();
})();
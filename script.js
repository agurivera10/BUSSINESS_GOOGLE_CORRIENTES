/* ============================================================
   GOOGLE LOCAL CORRIENTES — Interactive Script
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- SCROLL ANIMATIONS (IntersectionObserver) ----
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));

    // ---- MOBILE MENU ----
    const burger = document.getElementById('nav-burger');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (burger && mobileMenu) {
        burger.addEventListener('click', () => {
            mobileMenu.classList.toggle('is-open');
            burger.classList.toggle('is-active');
            document.body.style.overflow = mobileMenu.classList.contains('is-open') ? 'hidden' : '';
        });
        
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('is-open');
                burger.classList.remove('is-active');
                document.body.style.overflow = '';
            });
        });
    }

    // ---- FAQ ACCORDION ----
    const faqItems = document.querySelectorAll('.faq__item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq__question');
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('is-open');
            
            // Close all
            faqItems.forEach(i => i.classList.remove('is-open'));
            
            // Toggle current
            if (!isOpen) {
                item.classList.add('is-open');
            }
        });
    });

    // ---- NAV SCROLL EFFECT ----
    const nav = document.getElementById('nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 100) {
            nav.style.background = 'rgba(10, 10, 11, 0.95)';
        } else {
            nav.style.background = '';
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // ---- COUNTER ANIMATION ----
    const counters = document.querySelectorAll('[data-count]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.count);
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));

    function animateCounter(element, target) {
        const duration = 1500;
        const start = performance.now();
        
        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    // ---- SMOOTH SCROLL for anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = nav ? nav.offsetHeight + 20 : 80;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---- WHATSAPP FAB visibility ----
    const fab = document.getElementById('whatsapp-fab');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            fab.style.opacity = '1';
            fab.style.transform = 'translateY(0)';
        } else {
            fab.style.opacity = '0';
            fab.style.transform = 'translateY(20px)';
        }
    }, { passive: true });
    
    // Initial state
    if (fab) {
        fab.style.opacity = '0';
        fab.style.transform = 'translateY(20px)';
        fab.style.transition = 'all 0.3s ease';
    }
});

/**
 * Animations Configuration
 * Uses GSAP + ScrollTrigger for complex sequencing and layout animations.
 */

// Wait for window load to ensure all dynamic content is injected
window.addEventListener('load', () => {

    gsap.registerPlugin(ScrollTrigger);

    // =========================================
    // 1. CUSTOM CURSOR
    // =========================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("mousemove", (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot follows instantly
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Outline follows with delay (GSAP)
            gsap.to(cursorOutline, {
                x: posX,
                y: posY,
                duration: 0.15,
                ease: "power2.out"
            });
        });

        // Hover effects on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(cursorOutline, { scale: 1.5, borderColor: 'var(--secondary-color)', duration: 0.2 });
            });
            el.addEventListener('mouseleave', () => {
                gsap.to(cursorOutline, { scale: 1, borderColor: 'var(--primary-color)', duration: 0.2 });
            });
        });
    }

    // =========================================
    // 2. HERO ANIMATIONS
    // =========================================
    const heroTl = gsap.timeline();

    heroTl
        .from('.greeting', { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" })
        .from('.hero-content h1', { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
        .from('.tagline', { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
        .from('.hero-btns a', { y: 20, opacity: 0, stagger: 0.2, duration: 0.8 }, "-=0.6")
        .from('.gradient-sphere', { scale: 0, opacity: 0, duration: 1.5, ease: "elastic.out(1, 0.5)" }, "-=1")
        .from('.glass-card', {
            y: 50,
            opacity: 0,
            stagger: 0.2,
            duration: 1,
            ease: "back.out(1.7)"
        }, "-=1");


    // =========================================
    // 3. SCROLL ANIMATIONS (ScrollTrigger)
    // =========================================

    // Animate Section Titles
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 30,
            opacity: 0,
            duration: 0.8
        });
    });

    // About Section
    gsap.from('.about-image', {
        scrollTrigger: { trigger: '.about-grid', start: "top 75%" },
        x: -50, opacity: 0, duration: 1
    });

    gsap.from('.about-text', {
        scrollTrigger: { trigger: '.about-grid', start: "top 75%" },
        x: 50, opacity: 0, duration: 1, delay: 0.2
    });

    // Skills Progress Bars (Animate width)
    const skillBars = gsap.utils.toArray('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.dataset.width; // Get target width from data attribute
        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: "top 90%"
            },
            width: width,
            duration: 1.5,
            ease: "power2.out"
        });
    });

    // Stagger Project Cards
    gsap.from('.project-card', {
        scrollTrigger: { trigger: '#projects-container', start: "top 80%" },
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out"
    });

    // Timeline Items
    gsap.utils.toArray('.timeline-item').forEach(item => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%"
            },
            x: -30,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });

    // Contact Form
    gsap.from('.contact-wrapper', {
        scrollTrigger: { trigger: '.contact-wrapper', start: "top 80%" },
        y: 40,
        opacity: 0,
        duration: 0.8
    });
});

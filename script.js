document.addEventListener('DOMContentLoaded', () => {

    /* ---------- 1. NAVBAR SCROLL EFFECT ---------- */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    /* ---------- 2. MOBILE MENU TOGGLE ---------- */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ---------- 3. ACTIVE NAV LINK ON SCROLL ---------- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 120;
            if (window.scrollY >= top) current = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    /* ---------- 4. TYPING EFFECT ---------- */
    const typedEl = document.getElementById('typed-text');
    // Updated phrase list
    const phrases = ['Software Engineer', 'AI Engineer', 'ML Engineer', 'Problem Solver'];
    let phraseIndex = 0, charIndex = 0, deleting = false;

    function type() {
        const current = phrases[phraseIndex];
        typedEl.textContent = deleting
            ? current.substring(0, charIndex--)
            : current.substring(0, charIndex++);

        let speed = deleting ? 60 : 120;

        if (!deleting && charIndex === current.length + 1) {
            deleting = true;
            speed = 1500; // pause at end
        } else if (deleting && charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400;
        }
        setTimeout(type, speed);
    }
    if (typedEl) type();

    /* ---------- 5. SCROLL REVEAL ANIMATIONS ---------- */
    const revealEls = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    revealEls.forEach(el => revealObserver.observe(el));

    /* ---------- 6. SKILL BAR ANIMATION ---------- */
    const skillFills = document.querySelectorAll('.skill-fill');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                fill.style.width = fill.dataset.width;
                skillObserver.unobserve(fill);
            }
        });
    }, { threshold: 0.4 });
    skillFills.forEach(fill => skillObserver.observe(fill));

    /* ---------- 7. PROJECT CARD ENTRANCE ---------- */
    const projectCards = document.querySelectorAll('.project-card');
    const projectObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                projectObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    projectCards.forEach(card => projectObserver.observe(card));

    /* ---------- 8. CONTACT FORM ---------- */
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            formStatus.textContent = `Thanks, ${name}! Your message has been sent (demo).`;
            formStatus.style.color = '#22d3ee';
            form.reset();
            setTimeout(() => (formStatus.textContent = ''), 5000);
        });
    }

    /* ---------- 9. FOOTER YEAR ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

});
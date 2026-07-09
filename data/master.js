/* ============================================================
   master.js - Shababna Initiative
   Complete JavaScript - No Registration Form, Info Message on Register Click
   ============================================================ */

(function() {
    'use strict';

    // ============================================================
    // 1. DOM REFS
    // ============================================================
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

    const doc = document;
    const body = doc.body;

    // ============================================================
    // 2. PRELOADER
    // ============================================================
    function hidePreloader() {
        const preloader = $('#preloader');
        if (preloader) {
            preloader.classList.add('hide');
            setTimeout(() => { preloader.style.display = 'none'; }, 700);
        }
    }
    window.addEventListener('load', hidePreloader);
    setTimeout(hidePreloader, 3000);

    // ============================================================
    // 3. THEME TOGGLE
    // ============================================================
    function getStoredTheme() {
        return localStorage.getItem('shababna-theme') || 'light';
    }

    function setTheme(theme) {
        if (theme === 'dark') {
            doc.documentElement.setAttribute('data-theme', 'dark');
        } else {
            doc.documentElement.removeAttribute('data-theme');
        }
        localStorage.setItem('shababna-theme', theme);
        updateThemeIcon(theme);
    }

    function updateThemeIcon(theme) {
        const btn = $('#theme-toggle');
        if (!btn) return;
        const svg = btn.querySelector('svg');
        if (!svg) return;
        if (theme === 'dark') {
            svg.innerHTML = `
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            `;
        } else {
            svg.innerHTML = `
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            `;
        }
    }

    const initialTheme = getStoredTheme();
    setTheme(initialTheme);

    const themeBtn = $('#theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = doc.documentElement.hasAttribute('data-theme') ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            setTheme(next);
        });
    }

    // ============================================================
    // 4. LANGUAGE TOGGLE
    // ============================================================
    let currentLang = localStorage.getItem('shababna-lang') || 'ar';

    function setLang(lang) {
        currentLang = lang;
        localStorage.setItem('shababna-lang', lang);
        if (lang === 'en') {
            doc.documentElement.lang = 'en';
            doc.documentElement.dir = 'ltr';
            $('#lang-label').textContent = 'AR';
        } else {
            doc.documentElement.lang = 'ar';
            doc.documentElement.dir = 'rtl';
            $('#lang-label').textContent = 'EN';
        }
        translatePage(lang);
    }

    function translatePage(lang) {
        const strings = {
            ar: {
                'nav-hero': 'الرئيسية',
                'nav-about': 'عن المبادرة',
                'nav-achievements': 'الإنجازات',
                'nav-events': 'الفعاليات',
                'nav-upcoming': 'الفعاليات القادمة',
                'nav-stats': 'الإحصائيات',
                'nav-gallery': 'المعرض',
                'nav-contact': 'اتصل بنا',
                'hero-badge': '✨ مبادرة شبابية',
                'hero-title': 'شباب مصر',
                'hero-desc': 'مبادرة شبابية تهدف إلى خدمة الشباب وتطوير مهاراتهم في مختلف المجالات عبر برامج تدريبية متنوعة، حضوريًا وعن بُعد.',
                'hero-btn1': 'تعرف علينا',
                'hero-btn2': 'الفعاليات القادمة',
                'about-tag': 'تعرف علينا',
                'about-title': 'من نحن',
                'about-p1': 'شباب مصر هي مبادرة شبابية تهدف إلى خدمة الشباب، مساعدتهم، وتقديم دورات تدريبية في مختلف المجالات، سواء عبر الإنترنت أو الحضور الشخصي.',
                'about-p2': 'نؤمن بأن الشباب هم عماد المستقبل، ونعمل على تمكينهم بالمهارات والمعرفة التي تؤهلهم لسوق العمل والحياة.',
                'about-card1-title': 'الرؤية',
                'about-card1-desc': 'شباب متمكن قادر على قيادة المستقبل',
                'about-card2-title': 'الرسالة',
                'about-card2-desc': 'تمكين الشباب بالمهارات والمعرفة',
                'about-card3-title': 'القيم',
                'about-card3-desc': 'التعاون، الإبداع، التميز، المسؤولية',
                'about-stat-label': 'شاب مستفيد',
                'achievements-tag': 'إنجازاتنا',
                'achievements-title': 'رحلة الإنجازات',
                'events-tag': 'فعالياتنا',
                'events-title': 'فعاليات نظمناها',
                'events-participated-tag': 'شاركنا في',
                'events-participated-title': 'فعاليات شاركنا فيها',
                'upcoming-tag': 'قريبًا',
                'upcoming-title': 'الفعاليات القادمة',
                'upcoming-badge': 'قريبًا',
                'upcoming-event': 'Ai - Cyber Securely Event',
                'upcoming-location': '📍 قاعة المؤتمرات',
                'stats-tag': 'أرقامنا',
                'stats-title': 'إحصائيات المبادرة',
                'gallery-tag': 'معرض الصور',
                'gallery-title': 'معرض المبادرة',
                'contact-tag': 'تواصل معنا',
                'contact-title': 'ابقَ على تواصل',
                'contact-email': 'البريد الإلكتروني',
                'contact-location': 'الموقع',
                'footer-copyright': 'جميع الحقوق محفوظة.',
                'footer-quick': 'روابط سريعة',
                'footer-follow': 'تابعنا',
                'footer-brand-desc': 'مبادرة شبابية لخدمة الشباب وتطوير مهاراتهم',
                'back-top-label': 'العودة للأعلى',
                'reg-btn-text': 'تسجيل',
                'info-heading': 'سيتم الإعلان قريبًا',
                'info-text': 'جميع التفاصيل والتسجيل سيكون متاحًا قريبًا. تابعونا!',
            },
            en: {
                'nav-hero': 'Home',
                'nav-about': 'About',
                'nav-achievements': 'Achievements',
                'nav-events': 'Events',
                'nav-upcoming': 'Upcoming',
                'nav-stats': 'Stats',
                'nav-gallery': 'Gallery',
                'nav-contact': 'Contact',
                'hero-badge': '✨ Youth Initiative',
                'hero-title': 'Shababna',
                'hero-desc': 'A youth initiative aimed at serving young people, helping them, and providing courses in various fields online, offline, and in-person.',
                'hero-btn1': 'Learn More',
                'hero-btn2': 'Upcoming Events',
                'about-tag': 'About Us',
                'about-title': 'Who We Are',
                'about-p1': 'Shababna is a youth initiative aimed at serving young people, helping them, and providing training courses in various fields, both online and in-person.',
                'about-p2': 'We believe that youth are the backbone of the future, and we work to empower them with the skills and knowledge that qualify them for the job market and life.',
                'about-card1-title': 'Vision',
                'about-card1-desc': 'Empowered youth capable of leading the future',
                'about-card2-title': 'Mission',
                'about-card2-desc': 'Empowering youth with skills and knowledge',
                'about-card3-title': 'Values',
                'about-card3-desc': 'Collaboration, Creativity, Excellence, Responsibility',
                'about-stat-label': 'Youth Benefited',
                'achievements-tag': 'Our Achievements',
                'achievements-title': 'Journey of Achievements',
                'events-tag': 'Our Events',
                'events-title': 'Events We Organized',
                'events-participated-tag': 'We Participated',
                'events-participated-title': 'Events We Joined',
                'upcoming-tag': 'Coming Soon',
                'upcoming-title': 'Upcoming Events',
                'upcoming-badge': 'Coming Soon',
                'upcoming-event': 'Ai - Cyber Securely Event',
                'upcoming-location': '📍 Conference Hall',
                'stats-tag': 'Our Numbers',
                'stats-title': 'Initiative Statistics',
                'gallery-tag': 'Photo Gallery',
                'gallery-title': 'Initiative Gallery',
                'contact-tag': 'Contact Us',
                'contact-title': 'Stay in Touch',
                'contact-email': 'Email',
                'contact-location': 'Location',
                'footer-copyright': 'All rights reserved.',
                'footer-quick': 'Quick Links',
                'footer-follow': 'Follow Us',
                'footer-brand-desc': 'A youth initiative serving and developing youth skills',
                'back-top-label': 'Back to Top',
                'reg-btn-text': 'Register',
                'info-heading': 'Coming Soon',
                'info-text': 'All details and registration will be available soon. Stay tuned!',
            }
        };

        const t = strings[lang] || strings.ar;

        // Nav
        const navLinks = $$('.nav-links a');
        const navMap = ['nav-hero', 'nav-about', 'nav-achievements', 'nav-events', 'nav-upcoming', 'nav-stats', 'nav-gallery', 'nav-contact'];
        navLinks.forEach((el, i) => {
            if (navMap[i]) el.textContent = t[navMap[i]] || el.textContent;
        });

        const mobileLinks = $$('#mobile-menu nav a');
        mobileLinks.forEach((el, i) => {
            if (navMap[i]) el.textContent = t[navMap[i]] || el.textContent;
        });

        // Hero
        const heroBadge = $('.hero-badge');
        if (heroBadge) heroBadge.textContent = t['hero-badge'];
        const heroDesc = $('.hero-desc');
        if (heroDesc) heroDesc.textContent = t['hero-desc'];
        const heroBtn1 = $('.hero-buttons .btn-primary span');
        if (heroBtn1) heroBtn1.textContent = t['hero-btn1'];
        const heroBtn2 = $('.hero-buttons .btn-outline span');
        if (heroBtn2) heroBtn2.textContent = t['hero-btn2'];

        // About
        const aboutTag = $('.about-section .section-tag');
        if (aboutTag) aboutTag.textContent = t['about-tag'];
        const aboutTitle = $('.about-section .section-header h2');
        if (aboutTitle) aboutTitle.textContent = t['about-title'];
        const aboutP1 = $$('.about-text p')[0];
        if (aboutP1) aboutP1.textContent = t['about-p1'];
        const aboutP2 = $$('.about-text p')[1];
        if (aboutP2) aboutP2.textContent = t['about-p2'];
        const aboutCards = $$('.about-card h4');
        if (aboutCards[0]) aboutCards[0].textContent = t['about-card1-title'];
        if (aboutCards[1]) aboutCards[1].textContent = t['about-card2-title'];
        if (aboutCards[2]) aboutCards[2].textContent = t['about-card3-title'];
        const aboutCardDescs = $$('.about-card p');
        if (aboutCardDescs[0]) aboutCardDescs[0].textContent = t['about-card1-desc'];
        if (aboutCardDescs[1]) aboutCardDescs[1].textContent = t['about-card2-desc'];
        if (aboutCardDescs[2]) aboutCardDescs[2].textContent = t['about-card3-desc'];
        const aboutStatLabel = $('.about-stat-label');
        if (aboutStatLabel) aboutStatLabel.textContent = t['about-stat-label'];

        // Achievements
        const achTag = $('.achievements-section .section-tag');
        if (achTag) achTag.textContent = t['achievements-tag'];
        const achTitle = $('.achievements-section .section-header h2');
        if (achTitle) achTitle.textContent = t['achievements-title'];

        // Events Organized
        const evTag = $('.events-section .section-tag');
        if (evTag) evTag.textContent = t['events-tag'];
        const evTitle = $('.events-section .section-header h2');
        if (evTitle) evTitle.textContent = t['events-title'];

        // Events Participated
        const epTag = $('.events-participated-section .section-tag');
        if (epTag) epTag.textContent = t['events-participated-tag'];
        const epTitle = $('.events-participated-section .section-header h2');
        if (epTitle) epTitle.textContent = t['events-participated-title'];

        // Upcoming
        const upTag = $('.upcoming-section .section-tag');
        if (upTag) upTag.textContent = t['upcoming-tag'];
        const upTitle = $('.upcoming-section .section-header h2');
        if (upTitle) upTitle.textContent = t['upcoming-title'];
        const upBadge = $('.upcoming-badge');
        if (upBadge) upBadge.textContent = t['upcoming-badge'];
        const upEvent = $('.upcoming-card h3');
        if (upEvent) upEvent.textContent = t['upcoming-event'];
        const upLoc = $('.upcoming-location');
        if (upLoc) upLoc.textContent = t['upcoming-location'];

        // Register button text
        const regBtn = $('#reg-reveal-btn');
        if (regBtn) {
            const span = regBtn.querySelector('span');
            if (span) span.textContent = t['reg-btn-text'];
        }

        // Info message
        const infoHeading = $('.register-info h4');
        if (infoHeading) infoHeading.textContent = t['info-heading'];
        const infoText = $('.register-info p');
        if (infoText) infoText.textContent = t['info-text'];

        // Stats
        const stTag = $('.stats-section .section-tag');
        if (stTag) stTag.textContent = t['stats-tag'];
        const stTitle = $('.stats-section .section-header h2');
        if (stTitle) stTitle.textContent = t['stats-title'];

        // Gallery
        const glTag = $('.gallery-section .section-tag');
        if (glTag) glTag.textContent = t['gallery-tag'];
        const glTitle = $('.gallery-section .section-header h2');
        if (glTitle) glTitle.textContent = t['gallery-title'];

        // Contact
        const ctTag = $('.contact-section .section-tag');
        if (ctTag) ctTag.textContent = t['contact-tag'];
        const ctTitle = $('.contact-section .section-header h2');
        if (ctTitle) ctTitle.textContent = t['contact-title'];
        const ctEmail = $$('.contact-item strong')[0];
        if (ctEmail) ctEmail.textContent = t['contact-email'];
        const ctLoc = $$('.contact-item strong')[1];
        if (ctLoc) ctLoc.textContent = t['contact-location'];

        // Footer
        const footerBrandDesc = $('.footer-brand p');
        if (footerBrandDesc) footerBrandDesc.textContent = t['footer-brand-desc'];
        const footerQuick = $$('.footer-links h4')[0];
        if (footerQuick) footerQuick.textContent = t['footer-quick'];
        const footerFollow = $$('.footer-links h4')[1];
        if (footerFollow) footerFollow.textContent = t['footer-follow'];
        const footerCopy = $('.footer-bottom p');
        if (footerCopy) {
            const year = new Date().getFullYear();
            footerCopy.innerHTML = `&copy; ${year} <strong>شبابنا</strong>. ${t['footer-copyright']}`;
        }

        const backBtn = $('#back-top');
        if (backBtn) backBtn.setAttribute('aria-label', t['back-top-label']);
    }

    setLang(currentLang);

    const langBtn = $('#lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const next = currentLang === 'ar' ? 'en' : 'ar';
            setLang(next);
        });
    }

    // ============================================================
    // 5. MOBILE MENU
    // ============================================================
    const menuToggle = $('#menu-toggle');
    const mobileMenu = $('#mobile-menu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('open');
            menuToggle.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen);
            body.style.overflow = isOpen ? 'hidden' : '';
        });

        $$('#mobile-menu nav a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                body.style.overflow = '';
            });
        });
    }

    // ============================================================
    // 6. SCROLL PROGRESS
    // ============================================================
    const progressBar = $('#scroll-progress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = doc.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = Math.min(progress, 100) + '%';
        });
    }

    // ============================================================
    // 7. BACK TO TOP
    // ============================================================
    const backTop = $('#back-top');
    if (backTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backTop.classList.add('visible');
            } else {
                backTop.classList.remove('visible');
            }
        });
        backTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================================
    // 8. STICKY NAVBAR
    // ============================================================
    const navbar = $('#navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ============================================================
    // 9. TYPING EFFECT
    // ============================================================
    function initTyping() {
        const el = $('#hero-typing');
        if (!el) return;
        const phrases = ['مبادرة شبابية', 'تمكين الشباب', 'مستقبل أفضل', 'نصنع التغيير'];
        const enPhrases = ['Youth Initiative', 'Empowering Youth', 'Better Future', 'Making Change'];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let speed = 80;

        function type() {
            const phrasesList = currentLang === 'en' ? enPhrases : phrases;
            const currentPhrase = phrasesList[phraseIndex];

            if (isDeleting) {
                el.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                speed = 40;
            } else {
                el.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                speed = 80;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                speed = 1200;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrasesList.length;
                speed = 400;
            }

            setTimeout(type, speed);
        }

        setTimeout(type, 600);
    }
    initTyping();

    // ============================================================
    // 10. HERO CANVAS (Particle Background)
    // ============================================================
    function initHeroCanvas() {
        const canvas = $('#hero-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let w, h;
        let particles = [];
        const particleCount = 80;
        let animationId = null;

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            w = canvas.width = rect.width || window.innerWidth;
            h = canvas.height = rect.height || window.innerHeight;
        }

        function createParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.6,
                    vy: (Math.random() - 0.5) * 0.6,
                    r: Math.random() * 2 + 1.5,
                    alpha: Math.random() * 0.5 + 0.2,
                });
            }
        }

        function draw() {
            ctx.clearRect(0, 0, w, h);

            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
                gradient.addColorStop(0, `rgba(108, 99, 255, ${p.alpha})`);
                gradient.addColorStop(1, `rgba(108, 99, 255, 0)`);
                ctx.fillStyle = gradient;
                ctx.fill();
            }

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(108, 99, 255, ${0.08 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }

            animationId = requestAnimationFrame(draw);
        }

        function init() {
            resize();
            createParticles();
            if (animationId) cancelAnimationFrame(animationId);
            draw();
        }

        window.addEventListener('resize', () => {
            resize();
            createParticles();
        });

        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    if (!animationId) draw();
                } else {
                    if (animationId) {
                        cancelAnimationFrame(animationId);
                        animationId = null;
                    }
                }
            }
        }, { threshold: 0.1 });
        observer.observe(canvas.parentElement);

        init();
    }
    initHeroCanvas();

    // ============================================================
    // 11. SCROLL REVEAL
    // ============================================================
    function initScrollReveal() {
        const items = [
            ...$$('.timeline-item'),
            ...$$('.participated-card'),
            ...$$('.stat-card'),
        ];

        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = parseInt(el.getAttribute('data-delay')) || 0;
                    setTimeout(() => {
                        el.classList.add('revealed');
                    }, delay);
                    observer.unobserve(el);
                }
            }
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px',
        });

        for (const item of items) {
            observer.observe(item);
        }

        const statCards = $$('.stat-card');
        statCards.forEach((card, i) => {
            card.setAttribute('data-delay', i * 80);
            observer.observe(card);
        });
    }
    initScrollReveal();

    // ============================================================
    // 12. ANIMATED COUNTERS
    // ============================================================
    function initCounters() {
        const counters = $$('.stat-number[data-target]');
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-target'));
                    if (!target || isNaN(target)) continue;
                    animateCounter(el, target);
                    observer.unobserve(el);
                }
            }
        }, { threshold: 0.5 });

        for (const counter of counters) {
            observer.observe(counter);
        }
    }

    function animateCounter(el, target) {
        let current = 0;
        const duration = 1800;
        const steps = 60;
        const increment = target / steps;
        const stepTime = duration / steps;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = Math.round(current);
        }, stepTime);
    }
    initCounters();

    function initAboutCounter() {
        const el = $('.about-stat-num');
        if (!el) return;
        const target = parseInt(el.getAttribute('data-count')) || 100;

        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    animateCounter(el, target);
                    observer.unobserve(el);
                }
            }
        }, { threshold: 0.5 });
        observer.observe(el);
    }
    initAboutCounter();

    // ============================================================
    // 13. GALLERY - Masonry with Lightbox
    // ============================================================
    function initGallery() {
        const container = $('#gallery-masonry');
        if (!container) return;

        const images = [
            'photo_2026-06-30_18-04-08%20(3).jpg',
            'photo_2026-06-30_18-44-23.jpg',
            'photo_2026-06-30_18-13-17.jpg',
            'photo_2026-06-30_18-13-42.jpg',
            'photo_2026-06-30_18-12-06.jpg',
            'photo_2026-06-30_18-03-32.jpg',
            'photo_2026-06-30_18-03-35.jpg',
            'photo_2026-06-30_18-03-36.jpg',
            'photo_2026-06-30_18-03-38.jpg',
            'photo_2026-06-30_18-05-05.jpg',
            'photo_2026-06-30_18-06-01.jpg',
            'photo_2026-06-30_18-12-57.jpg',
            'photo_2026-06-30_18-04-08%20(2).jpg',
        ];

        const shuffled = [...images].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, 12);

        let html = '';
        const sizes = ['', 'tall', 'wide', 'tall', '', 'wide', '', 'tall', '', 'wide', '', ''];
        for (let i = 0; i < selected.length; i++) {
            const cls = sizes[i % sizes.length] || '';
            html += `
                <div class="gallery-item ${cls}" data-src="data/img/${selected[i]}">
                    <img src="data/img/${selected[i]}" alt="معرض شبابنا ${i + 1}" loading="lazy" />
                </div>
            `;
        }
        container.innerHTML = html;

        // Lightbox
        const lightbox = $('#lightbox');
        const lightboxImg = $('#lightbox-img');
        const lightboxClose = $('#lightbox-close');

        if (lightbox && lightboxImg) {
            container.addEventListener('click', (e) => {
                const item = e.target.closest('.gallery-item');
                if (!item) return;
                const src = item.getAttribute('data-src') || item.querySelector('img')?.src;
                if (src) {
                    lightboxImg.src = src;
                    lightboxImg.alt = item.querySelector('img')?.alt || 'صورة المعرض';
                    lightbox.classList.add('active');
                    body.style.overflow = 'hidden';
                }
            });

            function closeLightbox() {
                lightbox.classList.remove('active');
                body.style.overflow = '';
            }

            if (lightboxClose) {
                lightboxClose.addEventListener('click', closeLightbox);
            }
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) closeLightbox();
            });
            doc.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeLightbox();
            });
        }
    }
    initGallery();

    // ============================================================
    // 14. RIPPLE EFFECT
    // ============================================================
    function initRipple() {
        const btns = $$('.btn-ripple');
        for (const btn of btns) {
            btn.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const ripple = document.createElement('span');
                ripple.className = 'ripple';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.style.width = ripple.style.height = '20px';
                this.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            });
        }
    }
    initRipple();

    // ============================================================
    // 15. SMOOTH ANCHOR SCROLL
    // ============================================================
    function initSmoothAnchors() {
        const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
        $$('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                const target = doc.querySelector(targetId);
                if (!target) return;
                e.preventDefault();
                const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
                window.scrollTo({ top, behavior: 'smooth' });
                if (mobileMenu) {
                    mobileMenu.classList.remove('open');
                    if (menuToggle) {
                        menuToggle.classList.remove('active');
                        menuToggle.setAttribute('aria-expanded', 'false');
                    }
                    body.style.overflow = '';
                }
            });
        });
    }
    initSmoothAnchors();

    // ============================================================
    // 16. ACCESSIBILITY
    // ============================================================
    function initAccessibility() {
        const backBtn = $('#back-top');
        if (backBtn) {
            backBtn.setAttribute('role', 'button');
            backBtn.setAttribute('tabindex', '0');
        }
        const themeBtn = $('#theme-toggle');
        if (themeBtn) {
            themeBtn.setAttribute('role', 'button');
            themeBtn.setAttribute('tabindex', '0');
        }
        const langBtn = $('#lang-toggle');
        if (langBtn) {
            langBtn.setAttribute('role', 'button');
            langBtn.setAttribute('tabindex', '0');
        }
        const menuBtn = $('#menu-toggle');
        if (menuBtn) {
            menuBtn.setAttribute('role', 'button');
            menuBtn.setAttribute('tabindex', '0');
        }
    }
    initAccessibility();

    // ============================================================
    // 17. PARALLAX
    // ============================================================
    function initParallax() {
        const blobs = $$('.hero-blob');
        if (!blobs.length) return;

        doc.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            blobs.forEach((blob, i) => {
                const factor = (i + 1) * 0.4;
                blob.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        });
    }
    initParallax();

    // ============================================================
    // 18. REGISTRATION REVEAL (shows info message)
    // ============================================================
    function initRegistrationReveal() {
        const revealBtn = $('#reg-reveal-btn');
        const infoDiv = $('#register-info');
        if (!revealBtn || !infoDiv) return;

        revealBtn.addEventListener('click', function(e) {
            e.preventDefault();

            // Show info message with animation
            infoDiv.style.display = 'block';

            // Scroll to it smoothly
            setTimeout(() => {
                const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
                const top = infoDiv.getBoundingClientRect().top + window.scrollY - navHeight - 20;
                window.scrollTo({ top, behavior: 'smooth' });
            }, 100);

            // Disable button after click (optional)
            this.disabled = true;
            this.style.opacity = '0.6';
            this.style.cursor = 'default';
        });
    }
    initRegistrationReveal();

    // ============================================================
    // 19. AUTO-REVEAL SAFETY
    // ============================================================
    setTimeout(() => {
        $$('.timeline-item:not(.revealed), .participated-card:not(.revealed), .stat-card:not(.revealed)').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.85) {
                el.classList.add('revealed');
            }
        });
    }, 1500);

    // ============================================================
    // 20. CONSOLE LOG
    // ============================================================
    console.log('%c شبابنا %c مبادرة شبابية %c',
        'background:#6C63FF;color:#fff;padding:6px 12px;border-radius:4px 0 0 4px;font-weight:bold;font-size:1.2rem;',
        'background:#FF6584;color:#fff;padding:6px 12px;border-radius:0 4px 4px 0;font-weight:bold;font-size:1.2rem;',
        'background:transparent;'
    );
    console.log('✨ شكراً لزيارتك موقع مبادرة شبابنا ✨');

})();
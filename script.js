// Page Loader Fade Out & Laptop + Typewriter Orchestration
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const laptopLid = document.getElementById('laptop-lid');
    const screenContent = document.getElementById('screen-content');
    const screenAvatar = document.getElementById('screen-avatar');

    // Typewriter configuration
    const typewriterLines = [
        { id: 'typewriter-line-1', text: '> Hello, I\'m Pavitra 👋' },
        { id: 'typewriter-line-2', text: '> Full-Stack Engineer' },
        { id: 'typewriter-line-3', text: '> I build things that work.' }
    ];

    // Typewriter function — types characters one by one with cursor
    function typewriterEffect(elementId, text, speed = 50) {
        return new Promise((resolve) => {
            const el = document.getElementById(elementId);
            if (!el) { resolve(); return; }
            el.classList.add('typing');
            let i = 0;
            function type() {
                if (i < text.length) {
                    el.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    el.classList.remove('typing');
                    el.classList.add('done');
                    resolve();
                }
            }
            type();
        });
    }

    // Master timeline
    if (loader) {
        // Step 1: Fade out loader (after 1.2s)
        setTimeout(() => {
            loader.classList.add('fade-out');

            // Step 2: Open the laptop lid (after loader fades)
            setTimeout(() => {
                if (laptopLid) laptopLid.classList.add('open');

                // Step 3: Show screen content (after lid opens)
                setTimeout(() => {
                    if (screenContent) screenContent.classList.add('visible');

                    // Step 4: Pop in avatar
                    setTimeout(async () => {
                        if (screenAvatar) screenAvatar.classList.add('pop-in');

                        // Step 5: Typewriter lines sequentially
                        await new Promise(r => setTimeout(r, 400));
                        for (const line of typewriterLines) {
                            await typewriterEffect(line.id, line.text, 45);
                            await new Promise(r => setTimeout(r, 200));
                        }

                        // Step 6: Show hero CTAs & socials after typewriter completes
                        const firstCtas = document.querySelector('.hero-ctas');
                        const firstSocials = document.querySelector('.hero-socials');
                        if (firstCtas) firstCtas.classList.add('reveal-active');
                        if (firstSocials) firstSocials.classList.add('reveal-active');

                    }, 300);
                }, 800);
            }, 400);
        }, 1200);
    }
});

window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressLine = document.getElementById('scroll-progress');
    if (progressLine) progressLine.style.width = scrolled + "%";
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Navigation Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking navigation link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // 2. Active Navigation link indicator on Scroll (Scrollspy)
    const sections = document.querySelectorAll('section');
    
    function scrollSpy() {
        const scrollPosition = window.scrollY + 160; // offset for nav height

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

    window.addEventListener('scroll', scrollSpy);
    scrollSpy(); // run once on load

    // 3. Intersection Observer for Scroll Animations & dynamic triggers
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of the element is visible
    };

    const sectionElements = document.querySelectorAll(
        '.hero-ctas, .hero-socials, .reveal-slide-left, .reveal-flip, .reveal-curtain, .reveal-drop-rotate, .reveal-blur-sharp, .reveal-grid-wave, .reveal-zoom-spring, .reveal-slide-bottom-left, .reveal-slide-bottom-right'
    );

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                
                // Specific handles when sections reveal
                
                // A. Skills Progress Bars Fill
                if (entry.target.classList.contains('reveal-grid-wave')) {
                    fillSkillBars();
                }

                // B. Achievements Count-up Stats
                if (entry.target.classList.contains('reveal-zoom-spring')) {
                    triggerCounters();
                }

                observer.unobserve(entry.target); // trigger animation once
            }
        });
    }, observerOptions);

    sectionElements.forEach(el => {
        animationObserver.observe(el);
    });

    // Landing load triggers are handled after loader fade-out in window 'load' listener

    // 4. Fill Skills Progress Bars Function
    function fillSkillBars() {
        const progressBars = document.querySelectorAll('.skill-progress-bar');
        progressBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = `${targetWidth}%`;
        });
    }

    // 5. Stat Counter Count-Up Function
    let countersTriggered = false;

    function triggerCounters() {
        if (countersTriggered) return;
        countersTriggered = true;

        const counters = document.querySelectorAll('.counter-val');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds count-up duration
            const increment = target / (duration / 16); // ~60fps
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current) + (target === 400 ? '+' : '');
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target + (target === 400 ? '+' : '');
                }
            };
            
            updateCounter();
        });
    }

    // 6. Contact Form Submissions Handler & Validation
    const contactForm = document.getElementById('contact-form');
    const sendButton = document.getElementById('send-button');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Fetch Form elements
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !subject || !message) {
                alert('Please fill in all form fields.');
                return;
            }

            // Construct mailto link
            const targetEmail = 'pavitrapandeysagar@gmail.com';
            const emailSubject = encodeURIComponent(`[Portfolio Contact] ${subject}`);
            const emailBody = encodeURIComponent(
                `Hello Pavitra,\n\nYou have received a message from your portfolio contact form:\n\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}\n\n` +
                `Best regards,\n${name}`
            );

            const mailtoLink = `mailto:${targetEmail}?subject=${emailSubject}&body=${emailBody}`;

            // Create status response element
            const statusMsg = document.createElement('div');
            statusMsg.style.color = 'var(--accent-teal)';
            statusMsg.style.fontFamily = 'var(--font-mono)';
            statusMsg.style.fontSize = '13px';
            statusMsg.style.marginTop = '16px';
            statusMsg.innerText = 'Opening default mail application...';
            contactForm.appendChild(statusMsg);

            // Change button state
            const originalBtnContent = sendButton.innerHTML;
            sendButton.innerHTML = 'Redirecting... <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-loader"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></svg>';
            sendButton.disabled = true;

            // Trigger mailto redirection
            setTimeout(() => {
                window.location.href = mailtoLink;
                
                // Clear state & reset form
                setTimeout(() => {
                    contactForm.reset();
                    statusMsg.remove();
                    sendButton.innerHTML = originalBtnContent;
                    sendButton.disabled = false;
                }, 2000);
            }, 1000);
        });
    }

    // 7. Micro-interactions: Mouse Parallax for Hero section or subtle shadows
    const heroSection = document.getElementById('landing');
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.clientX) / 80;
            const y = (window.innerHeight / 2 - e.clientY) / 80;
            const heroSubtitle = document.querySelector('.hero-subtitle');
            if (heroSubtitle) {
                heroSubtitle.style.textShadow = `${x}px ${y}px 10px rgba(79, 209, 197, 0.15)`;
            }
        });
    }
});

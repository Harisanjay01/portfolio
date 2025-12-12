document.addEventListener('DOMContentLoaded', () => {
    // Generate Stars (increased to 400 for richer galaxy view)
    const starsContainer = document.getElementById('stars-container');
    if (starsContainer) {
        for (let i = 0; i < 400; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.width = `${Math.random() * 3}px`;
            star.style.height = star.style.width;
            star.style.animationDuration = `${2 + Math.random() * 3}s`;
            star.style.animationDelay = `${Math.random() * 3}s`;
            starsContainer.appendChild(star);
        }

        // Add shooting stars
        setInterval(() => {
            const shootingStar = document.createElement('div');
            shootingStar.className = 'shooting-star';
            shootingStar.style.left = `${Math.random() * 100}%`;
            shootingStar.style.top = `${Math.random() * 50}%`;
            starsContainer.appendChild(shootingStar);

            setTimeout(() => shootingStar.remove(), 3000);
        }, 5000);
    }

    // Resume PDF View Button
    const resumeBtn = document.getElementById('download-resume');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            window.open('https://drive.google.com/file/d/1OpJkjqKj3IPXNEUtFOXuPXAFOjw4XI9N/view', '_blank');
        });
    }

    // Custom Cursor Logic
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    const hoverTargets = document.querySelectorAll('.hover-target');

    // Initial position to avoid jumping
    const cursor = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const speed = 0.15;

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        mouse.x = posX;
        mouse.y = posY;

        // Dot follows instantly
        if (cursorDot) {
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
        }
    });

    function animateCursor() {
        const distX = mouse.x - cursor.x;
        const distY = mouse.y - cursor.y;

        cursor.x = cursor.x + distX * speed;
        cursor.y = cursor.y + distY * speed;

        if (cursorOutline) {
            cursorOutline.style.left = `${cursor.x}px`;
            cursorOutline.style.top = `${cursor.y}px`;
        }

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effects
    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering');
        });
        target.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering');
        });
    });

    // GSAP Animations
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Animations
        const tl = gsap.timeline();
        tl.from('.navbar', { y: -100, opacity: 0, duration: 1, ease: 'power4.out' })
            .from('.greeting', { y: 20, opacity: 0, duration: 0.8 }, '-=0.5')
            .from('h1', { y: 50, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.6')
            .from('.subtitle', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
            .from('.tagline', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
            .from('.cta-group', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
            .from('.hero-visual', { x: 50, opacity: 0, duration: 1.5, ease: 'power2.out' }, '-=1');

        // Scroll Animations for Sections
        gsap.utils.toArray('section').forEach(section => {
            gsap.from(section.children, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out'
            });
        });
    }

    // Glitch Effect for Name
    const glitchText = document.querySelector('.glitch');
    if (glitchText) {
        const originalText = glitchText.getAttribute('data-text');
        const chars = '!<>-_\\/[]{}—=+*^?#________';

        function randomChar() {
            return chars[Math.floor(Math.random() * chars.length)];
        }

        glitchText.addEventListener('mouseenter', () => {
            let iterations = 0;
            const interval = setInterval(() => {
                glitchText.innerText = originalText
                    .split('')
                    .map((letter, index) => {
                        if (index < iterations) {
                            return originalText[index];
                        }
                        return randomChar();
                    })
                    .join('');

                if (iterations >= originalText.length) {
                    clearInterval(interval);
                }

                iterations += 1 / 3;
            }, 30);
        });
    }

    // PDF Modal Functionality
    const modal = document.getElementById('pdf-modal');
    const programmingCert = document.getElementById('programming-cert');
    const closeModal = document.querySelector('.close-modal');
    const pdfButtons = document.querySelectorAll('.pdf-btn');

    // PDF URLs - Google Drive viewer links to open PDFs in new tab
    const pdfLinks = {
        c: 'https://drive.google.com/file/d/16pwRewJE-TEbUV9Q4yR2QjUB-x3wkZfP/view',
        java: 'https://drive.google.com/file/d/1hGtvY_N653T4XWX6sUHI-uZ6-sKl9jRI/view',
        python: 'https://drive.google.com/file/d/1uttfLDvlCAslIsqAhneryCyD9GUhM47s/view'
    };

    // Open modal when certification is clicked
    if (programmingCert) {
        programmingCert.addEventListener('click', () => {
            modal.classList.add('show');
        });
    }

    // Close modal when X is clicked
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }

    // Close modal when clicking outside the modal content
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Handle PDF button clicks
    pdfButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            const pdfUrl = pdfLinks[lang];

            if (pdfUrl) {
                // Open PDF in new tab
                window.open(pdfUrl, '_blank');
                // Close modal after selection
                modal.classList.remove('show');
            }
        });
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
        }
    });

    // Rocket to Top Animation
    const rocketBtn = document.getElementById('rocket-to-top');
    if (rocketBtn) {
        rocketBtn.addEventListener('click', () => {
            // Add launching animation
            rocketBtn.classList.add('launching');

            // Scroll to top smoothly
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

            // Remove animation class after animation completes
            setTimeout(() => {
                rocketBtn.classList.remove('launching');
            }, 1500);
        });
    }

    // Star Cursor Trail Effect
    let lastTrailTime = 0;
    const trailDelay = 50; // milliseconds between trail stars

    document.addEventListener('mousemove', (e) => {
        const currentTime = Date.now();

        if (currentTime - lastTrailTime > trailDelay) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.textContent = '✨';
            trail.style.left = e.pageX + 'px';
            trail.style.top = e.pageY + 'px';

            document.body.appendChild(trail);

            // Remove trail element after animation
            setTimeout(() => {
                trail.remove();
            }, 1000);

            lastTrailTime = currentTime;
        }
    });
});

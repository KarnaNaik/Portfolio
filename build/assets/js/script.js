document.addEventListener('DOMContentLoaded', () => {

    // --- Helper function to select elements ---
    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);

    // --- Typing Animation for Subtitle ---
    const subtitleElement = $('#typing-subtitle');
    if (subtitleElement) {
        const textToType = subtitleElement.textContent.trim();
        const cursorSpan = document.createElement('span');
        cursorSpan.className = 'cursor';
        cursorSpan.style.height = window.getComputedStyle(subtitleElement).fontSize;

        subtitleElement.textContent = ''; // Clear original text
        subtitleElement.appendChild(cursorSpan);

        let charIndex = 0;
        function type() {
            if (charIndex < textToType.length) {
                cursorSpan.insertAdjacentText('beforebegin', textToType.charAt(charIndex));
                charIndex++;
                setTimeout(type, 70); // Adjust typing speed
            } else {
                cursorSpan.style.animation = 'blink 1s infinite'; // Keep cursor blinking
            }
        }
        setTimeout(type, 500); // Start typing after a delay
    }

    // --- Project Card Flip ---
    $$('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent flipping when the GitHub button is clicked
            if (!e.target.closest('.btn-project')) {
                card.classList.toggle('is-flipped');
            }
        });
    });

    // --- Intersection Observer for Animations and Nav Highlighting ---
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $$('.main-nav a').forEach(link => link.classList.remove('active'));
                const id = entry.target.getAttribute('id');
                const activeLink = $(`.main-nav a[href="#${id}"]`);
                activeLink?.classList.add('active');
            }
        });
    }, { rootMargin: '-50% 0px -50% 0px' });

    $$('.content-section').forEach(section => {
        animationObserver.observe(section);
        navObserver.observe(section);
    });

    // --- Sticky Nav & Back-to-Top Button Visibility on Scroll ---
    const nav = $('.main-nav');
    const backToTopButton = $('.back-to-top-btn');
    const heroSection = $('.hero-section');

    if (heroSection && nav) {
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Show nav when hero section is not intersecting
                nav.classList.toggle('visible', !entry.isIntersecting);
            });
        }, { threshold: 0.1 }); // Trigger when 90% of hero is out of view
        heroObserver.observe(heroSection);
    }

    if (backToTopButton) {
        // Show/hide button based on scroll depth
        window.addEventListener('scroll', () => {
            backToTopButton.classList.toggle('visible', window.scrollY > 300);
        });

        // Smooth scroll to top on click
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Contact Form to WhatsApp ---
    const contactForm = $('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const form = event.target;
            const submitButton = form.querySelector('button[type="submit"]');
            const yourWhatsAppNumber = '917981398723'; // Your WhatsApp number

            const name = $('#name').value;
            const message = $('#message').value;

            const fullMessage = `Hi, I'm ${name}.\n\n${message}`;
            const whatsappUrl = `https://wa.me/${yourWhatsAppNumber}?text=${encodeURIComponent(fullMessage)}`;

            window.open(whatsappUrl, '_blank');

            // Provide user feedback on the button
            const originalButtonText = submitButton.textContent;
            submitButton.textContent = 'Redirecting...';
            submitButton.disabled = true;

            setTimeout(() => {
                form.reset(); // Reset the form fields
                submitButton.textContent = originalButtonText;
                submitButton.disabled = false;
            }, 3000); // Revert button state after 3 seconds
        });
    }
});

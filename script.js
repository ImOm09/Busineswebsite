// --- PLACE THIS INSIDE YOUR DOMContentLoaded SCRIPT BLOCK ---

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

// 1. Check user preference on page load
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    if (themeIcon) {
        themeIcon.className = 'fa-solid fa-sun'; // Show sun icon in light mode
    }
}

// 2. Toggle Theme on click
if (themeToggle && themeIcon) {
    themeToggle.addEventListener('click', function () {
        document.body.classList.toggle('light-theme');

        if (document.body.classList.contains('light-theme')) {
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('theme', 'light'); // Save preference
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('theme', 'dark');  // Save preference
        }
    });
}

// ================= HERO TYPEWRITER EFFECT =================
const typewriterEl = document.getElementById('typewriter');
if (typewriterEl) {
    const phrases = [
        'Protecting Your Digital Future.',
        'Next-Gen Threat Intelligence.',
        'Securing Networks 24/7.',
        'Zero-Trust Architecture.',
        'Advanced Penetration Testing.'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const current = phrases[phraseIndex];
        if (isDeleting) {
            typewriterEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 40 : 75;

        if (!isDeleting && charIndex === current.length) {
            speed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400;
        }
        setTimeout(type, speed);
    }
    type();
}

// ================= HERO COUNTER ANIMATION =================
const statNumbers = document.querySelectorAll('.stat-number');
if (statNumbers.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                let count = 0;
                const step = Math.ceil(target / 60);
                const counter = setInterval(() => {
                    count += step;
                    if (count >= target) {
                        el.textContent = target;
                        clearInterval(counter);
                    } else {
                        el.textContent = count;
                    }
                }, 25);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => observer.observe(el));
}


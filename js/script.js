// ================================================================
//   MUHAMMAD HASSAN — PORTFOLIO JS
//   script.js v2.0 — Full Redesign
// ================================================================

document.addEventListener('DOMContentLoaded', () => {

    // ================= 1. THEME TOGGLE =================
    const mhThemeBtn  = document.getElementById('mh-theme-toggle');
    const mhThemeIcon = document.getElementById('mh-theme-icon');

    // Apply saved theme on load (key: 'theme')
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        if (mhThemeIcon) mhThemeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    if (mhThemeBtn) {
        mhThemeBtn.addEventListener('click', () => {
            const isDark = document.body.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                if (mhThemeIcon) mhThemeIcon.classList.replace('fa-sun', 'fa-moon');
            } else {
                document.body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                if (mhThemeIcon) mhThemeIcon.classList.replace('fa-moon', 'fa-sun');
            }
        });
    }


    // ================= 2. MOBILE HAMBURGER MENU =================
    const mhHamburger = document.getElementById('mh-hamburger');
    const mhNavLinks  = document.getElementById('mh-nav-links');

    if (mhHamburger && mhNavLinks) {
        const mhHamburgerIcon = mhHamburger.querySelector('i');

        mhHamburger.addEventListener('click', (e) => {
            e.preventDefault();
            mhNavLinks.classList.toggle('active');

            if (mhNavLinks.classList.contains('active')) {
                mhHamburgerIcon.classList.replace('fa-bars', 'fa-times');
            } else {
                mhHamburgerIcon.classList.replace('fa-times', 'fa-bars');
            }
        });

        // Close menu on nav link click
        document.querySelectorAll('.mh-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mhNavLinks.classList.remove('active');
                if (mhHamburgerIcon) {
                    mhHamburgerIcon.classList.replace('fa-times', 'fa-bars');
                }
            });
        });
    }


    // ================= 3. INITIALIZE AOS ANIMATIONS =================
    AOS.init({
        easing:   'ease-out-cubic',
        duration: 900,
        offset:   60,
        once:     false,
        disable:  false,
    });


    // ================= 4. WHATSAPP FORM INTEGRATION =================
    const waForm = document.getElementById('mh-whatsapp-form');

    if (waForm) {
        waForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Your WhatsApp number (country code + number, no + or spaces)
            const phoneNumber = "923328847147";

            const name    = document.getElementById('wa-name').value.trim();
            const service = document.getElementById('wa-service').value;
            const message = document.getElementById('wa-message').value.trim();

            if (!name || !service || !message) return;

            const whatsappMessage =
                `*New Project Inquiry!* 🚀\n\n` +
                `*Name:* ${name}\n` +
                `*Service Required:* ${service}\n\n` +
                `*Project Details:*\n${message}`;

            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappURL    = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

            window.open(whatsappURL, '_blank');
        });
    }

});


// ================= 5. SCROLLSPY — ACTIVE NAV LINK =================
(function () {
    const sections  = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.mh-nav-link');

    if (!sections.length || !navLinks.length) return;

    const updateActiveLink = () => {
        let current = '';
        const scrollY = window.scrollY;

        sections.forEach(section => {
            if (scrollY >= section.offsetTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (current && href && href.includes(`#${current}`)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink(); // Run on load
})();


// ================= 6. NAVBAR SCROLL SHRINK EFFECT =================
(function () {
    const nav = document.querySelector('.mh-premium-nav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            nav.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)';
        } else {
            nav.style.boxShadow = '';
        }
    }, { passive: true });
})();
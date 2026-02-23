const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const langToggle = document.getElementById('lang-toggle');
const themeIcon = themeToggle.querySelector('i');

// Theme Switcher
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    let theme = body.getAttribute('data-theme');
    let newTheme = theme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

// Language Switcher Data
const translations = {
    en: {
        navHome: "Home",
        navAbout: "About",
        navServices: "Services",
        navContact: "Contact",
        heroGreeting: "Hi, I'm",
        heroName: "Rafe Sardar",
        heroTitle: "Student & Businessman",
        heroDesc: "I am a student and businessman with a strong passion for business and technology.",
        btnExplore: "Explore Ventures",
        btnContact: "Contact Me",
        aboutTitle: "About <span class='gradient-text'>Me</span>",
        aboutP1: "I am currently balancing my studies with my entrepreneurial pursuits. My core interests lie at the intersection of business and technology.",
        aboutP2: "I currently run two businesses—an offline store and a website selling platform—and I have plans to launch over 10 more ventures in the future.",
        stat1: "Active Businesses",
        stat2: "Planned Ventures",
        servicesTitle: "My <span class='gradient-text'>Ventures</span>",
        srv1Title: "Offline Store",
        srv1Desc: "Running a successful physical retail location serving the local community.",
        srv2Title: "Website Selling",
        srv2Desc: "Building and selling digital products and websites.",
        srv3Title: "Future Ventures",
        srv3Desc: "Planning and developing 10+ new business ideas bridging tech and retail.",
        contactTitle: "Get in <span class='gradient-text'>Touch</span>",
        contactEmail: "Email Me",
        contactLoc: "Location",
        locText: "Dhaka, Bangladesh",
        formName: "Your Name",
        formEmail: "Your Email",
        formMsg: "Your Message",
        formBtn: "Send Message",
        footerText: "© 2026 Rafe Sardar. All Rights Reserved."
    },
    bn: {
        navHome: "হোম",
        navAbout: "সম্পর্কে",
        navServices: "উদ্যোগ",
        navContact: "যোগাযোগ",
        heroGreeting: "হ্যালো, আমি",
        heroName: "রাফে সরদার",
        heroTitle: "ছাত্র এবং ব্যবসায়ী",
        heroDesc: "আমি একজন ছাত্র এবং ব্যবসায়ী, ব্যবসা এবং প্রযুক্তির প্রতি আমার গভীর আগ্রহ রয়েছে।",
        btnExplore: "উদ্যোগসমূহ দেখুন",
        btnContact: "যোগাযোগ করুন",
        aboutTitle: "আমার <span class='gradient-text'>সম্পর্কে</span>",
        aboutP1: "আমি বর্তমানে আমার পড়াশোনার পাশাপাশি উদ্যোক্তা হিসেবে কাজ করছি। আমার মূল আগ্রহ ব্যবসা এবং প্রযুক্তির মিলনে।",
        aboutP2: "আমি বর্তমানে দুটি ব্যবসা পরিচালনা করছি—একটি অফলাইন স্টোর এবং একটি ওয়েবসাইট বিক্রির প্ল্যাটফর্ম—এবং ভবিষ্যতে ১০টিরও বেশি নতুন উদ্যোগ শুরু করার পরিকল্পনা আছে।",
        stat1: "চলমান ব্যবসা",
        stat2: "পরিকল্পিত উদ্যোগ",
        servicesTitle: "আমার <span class='gradient-text'>উদ্যোগসমূহ</span>",
        srv1Title: "অফলাইন স্টোর",
        srv1Desc: "স্থানীয় সম্প্রদায়ের সেবায় একটি সফল ফিজিক্যাল রিটেইল স্টোর পরিচালনা।",
        srv2Title: "ওয়েবসাইট বিক্রি",
        srv2Desc: "ডিজিটাল পণ্য এবং ওয়েবসাইট তৈরি এবং বিক্রি করা।",
        srv3Title: "ভবিষ্যতের উদ্যোগ",
        srv3Desc: "প্রযুক্তি এবং রিটেইলকে যুক্ত করে ১০টিরও বেশি নতুন ব্যবসায়িক ধারনার পরিকল্পনা ও উন্নয়ন।",
        contactTitle: "যোগাযোগ <span class='gradient-text'>করুন</span>",
        contactEmail: "ইমেইল",
        contactLoc: "অবস্থান",
        locText: "ঢাকা, বাংলাদেশ",
        formName: "আপনার নাম",
        formEmail: "আপনার ইমেইল",
        formMsg: "আপনার বার্তা",
        formBtn: "বার্তা পাঠান",
        footerText: "© ২০২৬ রাফে সরদার। সর্বস্বত্ব সংরক্ষিত।"
    }
};

let currentLang = localStorage.getItem('lang') || 'en';
setLanguage(currentLang);

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'bn' : 'en';
    localStorage.setItem('lang', currentLang);
    setLanguage(currentLang);
});

function setLanguage(lang) {
    langToggle.textContent = lang === 'en' ? 'BN' : 'EN';

    if (lang === 'bn') {
        body.classList.add('lang-bn');
    } else {
        body.classList.remove('lang-bn');
    }

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.innerHTML = translations[lang][key];
            }
        }
    });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

function reveal() {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);
// Trigger once on load with a slight delay for smooth entry
setTimeout(reveal, 100);

// Form submission handling with Web3Forms
document.querySelector('.contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.style.opacity = '0.8';

    const formData = new FormData(this);

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully';
                btn.style.backgroundColor = '#10b981'; // Success color
                this.reset();
            } else {
                console.log('Error', data);
                btn.innerHTML = '<i class="fas fa-times"></i> Error occurred';
                btn.style.backgroundColor = '#ef4444'; // Error color
            }
        })
        .catch(error => {
            console.log('Error', error);
            btn.innerHTML = '<i class="fas fa-times"></i> Error occurred';
            btn.style.backgroundColor = '#ef4444'; // Error color
        })
        .finally(() => {
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
                btn.style.opacity = '1';
            }, 3000);
        });
});

// Advanced 3D Tilt Animation for Profile Picture
const tiltContainer = document.querySelector('.tilt-container');

if (tiltContainer) {
    tiltContainer.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = tiltContainer.getBoundingClientRect();

        // Calculate mouse position relative to container center
        const x = (e.clientX - left - width / 2) / (width / 2);
        const y = (e.clientY - top - height / 2) / (height / 2);

        // Multiplier for tilt intensity
        const tiltX = y * -15;
        const tiltY = x * 15;

        tiltContainer.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    tiltContainer.addEventListener('mouseleave', () => {
        tiltContainer.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
}

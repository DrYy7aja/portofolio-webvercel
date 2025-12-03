// DOM Elements
const sidebar = document.querySelector('.sidebar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.getElementById('themeIcon');
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const contactForm = document.getElementById('contactForm');
const levelBars = document.querySelectorAll('.level-bar');

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Close mobile menu when clicking on a nav item
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
        }
    });
});

// Theme Toggle
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

// Navigation
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all items
        navItems.forEach(navItem => navItem.classList.remove('active'));
        
        // Add active class to clicked item
        item.classList.add('active');
        
        // Get target page
        const targetId = item.getAttribute('data-target');
        
        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));
        
        // Show target page
        document.getElementById(targetId).classList.add('active');
        
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Animate skill bars on scroll
function animateSkillBars() {
    levelBars.forEach(bar => {
        const level = bar.getAttribute('data-level');
        const rect = bar.getBoundingClientRect();
        
        // If skill bar is in viewport
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            bar.style.width = `${level}%`;
        }
    });
}

// Contact Form Submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        
        // Show success message
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-check"></i><span>Pesan Terkirim!</span>';
        submitBtn.style.backgroundColor = '#4CAF50';
        
        // Reset form
        contactForm.reset();
        
        // Revert button after 3 seconds
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.backgroundColor = '';
        }, 3000);
        
        // Log to console (in real app, you would send to server)
        console.log('Form submitted:', {
            name: name,
            email: formData.get('email'),
            message: formData.get('message')
        });
    });
}

// Scroll animations
window.addEventListener('scroll', () => {
    animateSkillBars();
});

// Initialize skill bars on page load
window.addEventListener('load', () => {
    // Trigger skill bars animation after a short delay
    setTimeout(animateSkillBars, 500);
});

// Page loading animation
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation to home section
    const homeTitle = document.querySelector('.home-title');
    const homeDescription = document.querySelector('.home-description');
    
    if (homeTitle) {
        homeTitle.style.opacity = '0';
        homeTitle.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            homeTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            homeTitle.style.opacity = '1';
            homeTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    if (homeDescription) {
        homeDescription.style.opacity = '0';
        
        setTimeout(() => {
            homeDescription.style.transition = 'opacity 0.8s ease 0.3s';
            homeDescription.style.opacity = '1';
        }, 600);
    }
});

// Parallax effect for visual elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const visualElements = document.querySelectorAll('.visual-element');
    
    visualElements.forEach((element, index) => {
        const speed = 0.1 + (index * 0.05);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});
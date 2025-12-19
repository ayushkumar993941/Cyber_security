// Matrix Background Effect
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

// Set canvas to full window size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Characters - taken from the original project
const matrix = "日ﾊﾐﾋｰｳｼﾅﾓﾆｦﾓﾄｴﾒｶｷﾁﾅﾎﾗｽﾃｱﾉﾌﾔｰｸｹｺｴﾀｵﾘﾕﾗｾﾈｻﾜﾂﾝﾂﾝﾁﾄﾂﾄﾉﾌﾀﾃﾍｵｸﾒﾘｱｹﾞﾙﾌﾟﾛｸﾞﾗﾐﾝｸﾞ";
const chars = matrix.split('');

// Set the number of columns based on character size
const fontSize = 16;
let columns = Math.floor(canvas.width / fontSize);

// Create an array to track the Y position of each drop
const drops = [];
for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100; // Start drops at random positions above the viewport
}

// Draw the matrix effect
function draw() {
    // Set a semi-transparent black background to create the trail effect
    ctx.fillStyle = 'rgba(10, 10, 20, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Set the style for the characters
    ctx.fillStyle = '#00ff9d'; // Neon green color
    ctx.font = `${fontSize}px monospace`;
    
    // Loop over each drop
    for (let i = 0; i < drops.length; i++) {
        // Get a random character
        const text = chars[Math.floor(Math.random() * chars.length)];
        
        // Draw the character at the current position
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        // Randomly reset the drop to the top after it reaches the bottom
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        
        // Move the drop down
        drops[i]++;
    }
}

// Update canvas size when window is resized
function handleResize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    
    // Reset drops array
    drops.length = 0;
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }
}

// Typing effect for the terminal
const terminalText = "$> NexusGuard Security Initializing...\n$> Scanning for vulnerabilities...\n$> Firewall: ACTIVE\n$> Encryption: ENABLED\n$> System: SECURE";
let charIndex = 0;
const typingText = document.getElementById('typing-text');

function typeText() {
    if (charIndex < terminalText.length) {
        // Add the next character
        typingText.textContent += terminalText.charAt(charIndex);
        charIndex++;
        
        // Random speed between 30-80ms for a more natural typing effect
        const speed = Math.floor(Math.random() * 50) + 30;
        setTimeout(typeText, speed);
    } else {
        // Once done, blink the cursor a few times
        blinkCursor(6);
    }
}

function blinkCursor(times) {
    const cursor = document.querySelector('.cursor-blink');
    let count = 0;
    
    const interval = setInterval(() => {
        cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
        count++;
        
        if (count >= times * 2) {
            clearInterval(interval);
            // Reset and start typing again after a delay
            setTimeout(() => {
                typingText.textContent = '';
                charIndex = 0;
                typeText();
            }, 2000);
        }
    }, 400);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Account for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Custom cursor effect
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

// Make cursor elements visible
if (cursor) cursor.style.opacity = '1';
if (cursorFollower) cursorFollower.style.opacity = '1';

// Track cursor position
let mouseX = 0;
let mouseY = 0;
let posX = 0;
let posY = 0;

// Add mousemove event listener
if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animation loop for smooth cursor movement
    function animateCursor() {
        // Easing for the follower
        posX += (mouseX - posX) / 6;
        posY += (mouseY - posY) / 6;
        
        // Update cursor positions
        cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        cursorFollower.style.transform = `translate(${posX}px, ${posY}px)`;
        
        requestAnimationFrame(animateCursor);
    }
    
    // Start animation
    animateCursor();
    
    // Add hover effect for interactive elements
    const interactiveElements = ['a', 'button', 'input', 'textarea', '.service-card', '.nav-link', '.cta-button', '.secondary-button'];
    
    interactiveElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('cursor-hover');
                cursorFollower.classList.add('cursor-follower-hover');
            });
            
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('cursor-hover');
                cursorFollower.classList.remove('cursor-follower-hover');
            });
        });
    });
}

// Animate stats counter
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const speed = 200; // The lower the faster
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const count = +stat.innerText;
        const increment = target / speed;
        
        if (count < target) {
            // If the target contains a decimal, show one decimal place
            if (target % 1 !== 0) {
                stat.innerText = (count + increment).toFixed(1);
            } else {
                stat.innerText = Math.ceil(count + increment);
            }
            
            // Use requestAnimationFrame for smoother animation
            requestAnimationFrame(animateStats);
        } else {
            stat.innerText = target;
        }
    });
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add animation class when element is in view
            entry.target.classList.add('animate');
            
            // If it's the about section, start the stats counter
            if (entry.target.id === 'about') {
                setTimeout(animateStats, 500);
            }
        }
    });
}, observerOptions);

// Observe all sections
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    observer.observe(section);
});

// Start the typing effect when the page loads
window.addEventListener('DOMContentLoaded', () => {
    // Start the matrix animation
    setInterval(draw, 50);
    
    // Start the typing effect after a short delay
    setTimeout(typeText, 1000);
    
    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.service-card, .timeline-item, .contact-form');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        
        // Add a small delay to ensure the initial styles are applied
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100);
    });
});

// Form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const formValues = Object.fromEntries(formData.entries());
        
        // Here you would typically send the form data to a server
        console.log('Form submitted:', formValues);
        
        // Show success message
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Message Sent!';
        submitButton.style.backgroundColor = '#27c93f';
        
        // Reset form
        contactForm.reset();
        
        // Reset button after delay
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.backgroundColor = '';
        }, 3000);
    });
}
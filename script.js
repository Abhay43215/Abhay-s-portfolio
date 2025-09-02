// Initialize AOS animations
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: false,
        mirror: true
    });
    
    // Typed.js initialization
    var typed = new Typed('#element', {
        strings: ['Web Developer.', 'Graphic Designer.', 'UI/UX Designer.', 'Freelancer.'],
        typeSpeed: 50,
        backSpeed: 30,
        loop: true,
        backDelay: 1500
    });
    
    // Create particles on load
    createParticles();
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Show/hide back to top button
    const backToTop = document.querySelector('.back-to-top');
    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
});

// Theme toggle
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.querySelector('body');
    const themeIcon = document.querySelector('.theme-toggle i');
    
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('light-mode');
        if (body.classList.contains('light-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    });
});

// Custom cursor
document.addEventListener('DOMContentLoaded', function() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    window.addEventListener('mousemove', function(e) {
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
        
        cursorOutline.style.left = e.clientX + 'px';
        cursorOutline.style.top = e.clientY + 'px';
    });
    
    // Add hover effect to clickable elements
    const clickables = document.querySelectorAll('a, button, .hamburger, .theme-toggle');
    
    clickables.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursorDot.classList.add('expand');
            cursorOutline.classList.add('expand');
        });
        
        element.addEventListener('mouseleave', function() {
            cursorDot.classList.remove('expand');
            cursorOutline.classList.remove('expand');
        });
    });
});

// Particles animation
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 5 + 1;
        
        // Random animation duration
        const duration = Math.random() * 20 + 10;
        
        // Apply styles
        particle.style.left = posX + '%';
        particle.style.top = posY + '%';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.animationDuration = duration + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize EmailJS
(function() {
    // Configure your EmailJS public key here
    // Create a free account at https://www.emailjs.com/, then set PUBLIC KEY and SERVICE/TEMPLATE IDs below.
    const EMAILJS_PUBLIC_KEY = "REPLACE_WITH_EMAILJS_PUBLIC_KEY";
    try {
        if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'REPLACE_WITH_EMAILJS_PUBLIC_KEY') {
            emailjs.init(EMAILJS_PUBLIC_KEY);
        }
    } catch (err) {
        console.warn('EmailJS init failed:', err);
    }
})();

// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    // Load existing messages from localStorage
    function loadMessages() {
        const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
        return messages;
    }

    // Save message to localStorage
    function saveMessage(message) {
        const messages = loadMessages();
        messages.push({
            ...message,
            id: Date.now(),
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('contactMessages', JSON.stringify(messages));
    }

    // Handle form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Validate form data
        if (!formData.name || !formData.email || !formData.message) {
            showStatus('Please fill in all required fields', 'error');
            return;
        }

        // Attempt to send via EmailJS first
        const EMAILJS_SERVICE_ID = contactForm.getAttribute('data-emailjs-service') || 'REPLACE_WITH_SERVICE_ID';
        const EMAILJS_TEMPLATE_ID = contactForm.getAttribute('data-emailjs-template') || 'REPLACE_WITH_TEMPLATE_ID';

        const sendViaEmailJs = () => {
            if (typeof emailjs === 'undefined') return Promise.reject(new Error('EmailJS SDK not loaded'));
            if (!emailjs.__publicKey) return Promise.reject(new Error('EmailJS public key not set'));
            return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formData);
        };

        showStatus('Sending your message...', 'success');

        sendViaEmailJs()
            .then(() => {
                saveMessage(formData);
                showStatus('Message sent successfully! I will get back to you soon.', 'success');
                contactForm.reset();
            })
            .catch((error) => {
                console.warn('EmailJS send failed, saving locally instead:', error);
                saveMessage(formData);
                showStatus('Message saved locally. Please try again later or email me directly.', 'error');
            });
    });

    // Show status message
    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = 'form-status ' + type;
        
        // Hide status after 5 seconds
        setTimeout(() => {
            formStatus.textContent = '';
            formStatus.className = 'form-status';
        }, 5000);
    }

    // Add form validation styles
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('invalid', function(e) {
            e.preventDefault();
            this.classList.add('invalid');
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                this.classList.remove('invalid');
            }
        });
    });
});

// Chatbot functionality
document.addEventListener('DOMContentLoaded', function() {
    const chatbotContainer = document.querySelector('.chatbot-container');
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const chatbotButton = document.querySelector('.chatbot-button');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotMessages = document.querySelector('.chatbot-messages');

    // Toggle chatbot
    chatbotButton.addEventListener('click', () => {
        chatbotContainer.classList.add('active');
        chatbotInput.focus();
    });

    chatbotToggle.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
    });

    // Close chatbot when clicking outside
    document.addEventListener('click', (e) => {
        if (!chatbotContainer.contains(e.target) && chatbotContainer.classList.contains('active')) {
            chatbotContainer.classList.remove('active');
        }
    });

    // Send message function
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message) {
            // Add user message
            addMessage(message, 'user');
            chatbotInput.value = '';

            // Process and respond
            setTimeout(() => {
                const response = processMessage(message);
                addMessage(response, 'bot');
            }, 500);
        }
    }

    // Send message on button click or Enter key
    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Add message to chat
    function addMessage(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const icon = document.createElement('i');
        icon.className = sender === 'bot' ? 'fas fa-robot' : 'fas fa-user';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        content.innerHTML = message;
        
        messageDiv.appendChild(icon);
        messageDiv.appendChild(content);
        chatbotMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Process user message and generate response
    function processMessage(message) {
        const lowerMessage = message.toLowerCase();
        
        // Skills and experience
        if (lowerMessage.includes('skill') || lowerMessage.includes('experience')) {
            return `I have expertise in:
                <ul>
                    <li>HTML/CSS (95%)</li>
                    <li>JavaScript (75%)</li>
                    <li>React.js (85%)</li>
                    <li>Graphic Design (75%)</li>
                    <li>Git & GitHub (80%)</li>
                    <li>Data Analysis (60%)</li>
                </ul>`;
        }
        
        // Projects
        if (lowerMessage.includes('project') || lowerMessage.includes('work')) {
            return `Here are a few highlighted projects:
                <ul>
                    <li><a href="https://vehicle-booking-git-main-abhay-kumars-projects-ac3ee181.vercel.app/" target="_blank">Vehicle Booking Site</a></li>
                    <li><a href="https://ui-abun-assignment.vercel.app/" target="_blank">Abun Blogging Website</a></li>
                    <li><a href="https://weather-app-jade-three-88.vercel.app/" target="_blank">Weather Application</a></li>
                    <li><a href="https://ai-career-guide-peach.vercel.app/" target="_blank">AI Career Guidance System</a></li>
                </ul>
                Explore more in the Projects section!`;
        }
        
        // Contact
        if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('phone')) {
            return `You can reach me through:
                <ul>
                    <li>Email: abhay4321pal@gmail.com</li>
                    <li>Phone: +91 9044462594</li>
                    <li>Location: Lucknow, India</li>
                </ul>
                Or use the contact form on the website!`;
        }
        
        // Resume
        if (lowerMessage.includes('resume') || lowerMessage.includes('cv')) {
            return `You can download my resume from the header icons or <a href="assets/abhay_kumar_resume.pdf" download>click here to download</a>.`;
        }
        
        // Default response
        return `I'm not sure I understand. You can ask me about:
            <ul>
                <li>My skills and experience</li>
                <li>My projects</li>
                <li>How to contact me</li>
                <li>Download my resume</li>
                <li>Services I offer</li>
            </ul>`;
    }
}); 
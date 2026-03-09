// --- Time & Date ---
function updateTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    
    const timeElements = document.querySelectorAll('.time, .clock');
    timeElements.forEach(el => el.textContent = timeString);
    
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options); // e.g., Monday, March 9
    const dateElement = document.getElementById('lock-date');
    if (dateElement) dateElement.textContent = dateString;
}

setInterval(updateTime, 1000);
updateTime();

// --- Unlock Logic ---
const lockScreen = document.getElementById('lock-screen');
const homeScreen = document.getElementById('home-screen');

// Unlock interaction
if (lockScreen) {
    lockScreen.addEventListener('click', () => {
        lockScreen.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
        lockScreen.style.transform = 'translateY(-100%)';
        lockScreen.style.opacity = '0';
        
        homeScreen.classList.add('active');
        // Reset scale for home screen entry
        homeScreen.style.transform = 'scale(1)';
        
        setTimeout(() => {
            lockScreen.classList.remove('active');
            // Reset styles for next lock
            lockScreen.style.transform = ''; 
            lockScreen.style.opacity = '';
        }, 500);
    });
}

// --- App Navigation ---
const openEchoBtn = document.getElementById('open-echo');
const echoApp = document.getElementById('echo-app');
const echoWelcome = document.getElementById('echo-welcome');
const echoMain = document.getElementById('echo-main');
const echoStartBtn = document.getElementById('echo-start-btn');
const echoDetailPage = document.getElementById('echo-detail-page');

// Open Echo App
if (openEchoBtn) {
    openEchoBtn.addEventListener('click', () => {
        // App Open Animation
        openEchoBtn.style.transform = 'scale(1.2)';
        
        setTimeout(() => {
            openEchoBtn.style.transform = 'scale(1)';
            
            // Hide Home
            homeScreen.classList.remove('active');
            homeScreen.style.transform = 'scale(1.5)'; // Zoom effect
            homeScreen.style.opacity = '0';

            // Show Echo App
            echoApp.classList.add('active');
            
            // Reset Internal State
            resetEchoApp();
            
        }, 200);
    });
}

function resetEchoApp() {
    // Show Welcome, Hide others
    document.querySelectorAll('.echo-page').forEach(p => {
        p.classList.remove('active');
        p.style.opacity = '';
        p.style.transform = '';
    });
    echoWelcome.classList.add('active');
    echoWelcome.style.opacity = '1';
}

// Start Echo (Welcome -> Main)
if (echoStartBtn) {
    echoStartBtn.addEventListener('click', () => {
        echoWelcome.style.opacity = '0';
        echoWelcome.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            echoWelcome.classList.remove('active');
            
            echoMain.classList.add('active');
            // Force reflow
            void echoMain.offsetWidth;
            echoMain.style.opacity = '1';
            echoMain.style.transform = 'translateX(0)';
        }, 300);
    });
}

// --- Internal Echo Navigation ---
const detailContent = document.getElementById('detail-content');
const pageTitle = document.getElementById('page-title');

const pages = {
    about: {
        title: 'About Echo',
        content: `
            <div class="detail-section">
                <h2>Who We Are</h2>
                <p>Echo Development is a cutting-edge studio focused on creating immersive digital experiences. We blend design and technology to build products that feel alive.</p>
            </div>
            <div class="detail-section">
                <h2>Our Vision</h2>
                <p>To redefine the boundaries of user interaction through minimalist design and fluid motion.</p>
            </div>
             <div class="detail-section">
                <h2>Team</h2>
                <p>A global team of designers, engineers, and dreamers working together to build the future.</p>
            </div>
        `
    },
    services: {
        title: 'Services',
        content: `
            <div class="detail-section">
                <h2>UI/UX Design</h2>
                <p>Crafting intuitive and beautiful interfaces that users love. We focus on user-centric design principles.</p>
            </div>
            <div class="detail-section">
                <h2>Web Development</h2>
                <p>Building responsive, high-performance websites using the latest technologies like React, Vue, and WebGL.</p>
            </div>
            <div class="detail-section">
                <h2>Mobile Solutions</h2>
                <p>Native and cross-platform mobile application development for iOS and Android.</p>
            </div>
        `
    },
    projects: {
        title: 'Projects',
        content: `
            <div class="detail-section">
                <h2>Project Alpha</h2>
                <p>A revolutionary fintech app that simplifies personal finance management with AI-driven insights.</p>
            </div>
            <div class="detail-section">
                <h2>Beta Platform</h2>
                <p>An e-commerce solution for modern brands, featuring real-time analytics and seamless payment integration.</p>
            </div>
            <div class="detail-section">
                <h2>Gamma Tools</h2>
                <p>Developer productivity tools used by over 10,000 engineers worldwide.</p>
            </div>
        `
    },
    contact: {
        title: 'Contact',
        content: `
            <div class="detail-section">
                <h2>Get in Touch</h2>
                <p>We'd love to hear from you. Reach out for collaborations or just to say hi.</p>
                <br>
                <p><strong>Email:</strong> hello@echo.dev</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Location:</strong> San Francisco, CA</p>
            </div>
            <div style="margin-top: 30px; text-align: center;">
                <button class="primary-btn" onclick="alert('Message Sent!')" style="width: 100%;">Send Message</button>
            </div>
        `
    }
};

window.showEchoPage = function(pageKey) {
    const page = pages[pageKey];
    if (!page) return;

    // Set content
    pageTitle.textContent = page.title;
    detailContent.innerHTML = page.content;

    // Animate Main OUT
    echoMain.style.transform = 'translateX(-30%)';
    echoMain.style.opacity = '0';
    
    setTimeout(() => {
        echoMain.classList.remove('active');
        
        // Animate Detail IN
        echoDetailPage.classList.add('active');
        // Initial state for animation
        echoDetailPage.style.transform = 'translateX(30%)'; 
        echoDetailPage.style.opacity = '0';
        
        // Trigger animation
        requestAnimationFrame(() => {
            echoDetailPage.style.transform = 'translateX(0)';
            echoDetailPage.style.opacity = '1';
        });
        
    }, 300);
};

window.hideEchoPage = function() {
    // Animate Detail OUT
    echoDetailPage.style.transform = 'translateX(100%)';
    // echoDetailPage.style.opacity = '0'; // Keep opacity for slide out effect

    setTimeout(() => {
        echoDetailPage.classList.remove('active');
        
        // Animate Main IN
        echoMain.classList.add('active');
        echoMain.style.transform = 'translateX(-30%)';
        echoMain.style.opacity = '0';
        
        requestAnimationFrame(() => {
            echoMain.style.transform = 'translateX(0)';
            echoMain.style.opacity = '1';
        });
    }, 300);
};

// --- Home Indicator (Go Home) ---
const homeIndicator = document.querySelector('.home-indicator');
if (homeIndicator) {
    homeIndicator.addEventListener('click', () => {
        // Return to Home Screen from anywhere
        if (echoApp.classList.contains('active')) {
            // Animate Echo App closing
            echoApp.style.transform = 'scale(0.8)';
            echoApp.style.opacity = '0';
            
            setTimeout(() => {
                echoApp.classList.remove('active');
                echoApp.style.transform = ''; 
                echoApp.style.opacity = '';
                
                // Show Home
                homeScreen.classList.add('active');
                homeScreen.style.transform = 'scale(1)';
                homeScreen.style.opacity = '1';
            }, 300);
        }
    });
}

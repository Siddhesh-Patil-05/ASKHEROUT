/**
 * VALENTINE PROPOSAL - JAVASCRIPT
 * Handles typewriter effect, animations, button interactions, and celebration
 */

// ========================================
// EMAILJS CONFIGURATION - FILL IN YOUR DETAILS
// ========================================
// 1. Sign up at https://www.emailjs.com (free 200 emails/month)
// 2. Create an Email Service (Gmail/Outlook/etc)
// 3. Create an Email Template
// 4. Replace the placeholders below with your actual values

const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'Z_HVMnKm-V-exNbjr',        // Your EmailJS public key
    SERVICE_ID: 'service_j6bujum',          // Your email service ID
    TEMPLATE_ID: 'template_wwiimb4',        // Your email template ID
    TO_EMAIL: 'siddheshp103@gmail.com',    // Where to send the notification
    ENABLED: true  // Set to true after configuring above
};
const CONFIG = {
    typewriterSpeed: 100,      // ms per character
    pauseBetweenLines: 800,    // ms pause between text lines
    noButtonMessages: [
        "Wrong answer detected 🚨",
        "That option expired.",
        "System error 😌",
        "Nice try.",
        "404: NO not found",
        "Access denied 💅",
        "Try again (you can't)",
        "Invalid selection",
        "That's not an option bestie 😏",
        "Computer says no... wait, that's me 😌"
    ]
};

// ========================================
// DOM ELEMENTS
// ========================================
const elements = {
    introScreen: document.getElementById('introScreen'),
    typewriterText: document.getElementById('typewriterText'),
    continueBtn: document.getElementById('continueBtn'),
    proposalScreen: document.getElementById('proposalScreen'),
    proposalCard: document.querySelector('.proposal-card'),
    yesBtn: document.getElementById('yesBtn'),
    noBtn: document.getElementById('noBtn'),
    popupMessage: document.getElementById('popupMessage'),
    celebrationScreen: document.getElementById('celebrationScreen'),
    puppyGif: document.getElementById('puppyGif'),
    celebrationGif: document.getElementById('celebrationGif'),
    heartsContainer: document.getElementById('heartsContainer'),
    sparklesContainer: document.getElementById('sparklesContainer'),
    bgMusic: document.getElementById('bgMusic')
};

// ========================================
// TYPEWRITER EFFECT
// ========================================
const typewriterLines = [
    { text: "Hi...", highlight: false },
    { text: "Vaishnavi...", highlight: true },
    { text: "I have something important to ask you... 👀", highlight: false }
];

/**
 * Creates a typewriter animation for text lines
 * Types each character one by one with optional glow effect
 */
async function runTypewriterEffect() {
    for (let i = 0; i < typewriterLines.length; i++) {
        const line = typewriterLines[i];
        const lineElement = document.createElement('span');
        lineElement.className = 'line';
        elements.typewriterText.appendChild(lineElement);
        
        // Small delay before starting each line
        await sleep(300);
        
        // Type each character
        for (let j = 0; j < line.text.length; j++) {
            const char = line.text[j];
            
            // Check if we're at "Vaishnavi" and apply glow
            if (line.highlight && j === 0) {
                const nameSpan = document.createElement('span');
                nameSpan.className = 'highlight-name';
                lineElement.appendChild(nameSpan);
                
                // Type the name character by character with glow
                for (let k = 0; k < line.text.length; k++) {
                    nameSpan.textContent += line.text[k];
                    await sleep(CONFIG.typewriterSpeed);
                }
                break; // Skip normal typing since we handled it above
            } else if (!line.highlight) {
                lineElement.textContent += char;
                await sleep(CONFIG.typewriterSpeed);
            }
        }
        
        // Pause between lines
        await sleep(CONFIG.pauseBetweenLines);
    }
    
    // Show continue button after all text is typed
    showContinueButton();
}

/**
 * Shows the continue button with animation
 */
function showContinueButton() {
    elements.continueBtn.classList.remove('hidden');
}

// ========================================
// SCREEN TRANSITIONS
// ========================================

/**
 * Smoothly transitions from intro to proposal screen
 */
function transitionToProposal() {
    // Fade out intro
    elements.introScreen.classList.add('fade-out');
    
    setTimeout(() => {
        elements.introScreen.classList.add('hidden');
        elements.proposalScreen.classList.remove('hidden');
        
        // Trigger reflow for animation
        void elements.proposalScreen.offsetWidth;
        
        elements.proposalScreen.classList.add('visible');
    }, 800);
}

/**
 * Transitions to celebration screen with all the effects
 */
function transitionToCelebration() {
    // Trigger confetti
    triggerConfetti();
    
    // Change puppy to celebration GIF
    elements.puppyGif.style.transform = 'scale(0)';
    
    setTimeout(() => {
        // Switch to celebration GIF (using a happy dog GIF)
        elements.puppyGif.src = 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdWJtY3J1cGlkN2h6MHBnMXd2aW4wbmZ6dGd1a2w0dWJ5ZzZ2eCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26BRv0ThflsHCqDrG/giphy.gif';
        elements.puppyGif.style.transform = 'scale(1)';
    }, 300);
    
    // Fade to celebration screen
    elements.proposalScreen.style.opacity = '0';
    
    setTimeout(() => {
        elements.proposalScreen.classList.add('hidden');
        elements.celebrationScreen.classList.remove('hidden');
        
        void elements.celebrationScreen.offsetWidth;
        elements.celebrationScreen.classList.add('visible');
        
        // Start background music
        playBackgroundMusic();
        
        // Increase floating hearts
        increaseFloatingHearts();
        
        // Add heart bursts around agreement
        createHeartBursts();
    }, 1000);
}

// ========================================
// BUTTON INTERACTIONS
// ========================================

/**
 * Handles the NO button hover - moves it to random position
 */
function handleNoButtonHover(e) {
    const button = e.target;
    const container = elements.proposalScreen;
    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    
    // Calculate safe area (keeping button within screen)
    const padding = 20;
    const maxX = containerRect.width - buttonRect.width - padding;
    const maxY = containerRect.height - buttonRect.height - padding;
    
    // Generate random position
    const randomX = Math.random() * maxX + padding;
    const randomY = Math.random() * maxY + padding;
    
    // Apply new position with rotation
    const randomRotation = (Math.random() - 0.5) * 20; // -10 to 10 degrees
    
    button.style.position = 'absolute';
    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
    button.style.transform = `rotate(${randomRotation}deg)`;
    button.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    
    // Show playful popup message
    showPopupMessage(button);
}

/**
 * Shows a random playful popup message
 */
function showPopupMessage(button) {
    const message = CONFIG.noButtonMessages[Math.floor(Math.random() * CONFIG.noButtonMessages.length)];
    const buttonRect = button.getBoundingClientRect();
    
    elements.popupMessage.textContent = message;
    elements.popupMessage.classList.remove('hidden');
    
    // Position popup above the button
    const popupX = buttonRect.left + buttonRect.width / 2 - 100;
    const popupY = buttonRect.top - 60;
    
    elements.popupMessage.style.left = `${Math.max(10, popupX)}px`;
    elements.popupMessage.style.top = `${Math.max(10, popupY)}px`;
    
    // Hide popup after 2 seconds
    setTimeout(() => {
        elements.popupMessage.classList.add('hidden');
    }, 2000);
}

/**
 * Handles YES button click
 */
function handleYesClick() {
    // Disable both buttons
    elements.yesBtn.disabled = true;
    elements.noBtn.disabled = true;
    
    // Send email notification (if configured)
    sendYesNotification();
    
    // Trigger celebration
    transitionToCelebration();
}

// ========================================
// CONFETTI ANIMATION
// ========================================

/**
 * Triggers confetti explosion using canvas-confetti library
 */
function triggerConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;
    
    // Confetti colors (romantic pinks and reds)
    const colors = ['#ff69b4', '#ff1493', '#ffb6c1', '#ffd1dc', '#ff6b6b', '#ffffff'];
    
    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors,
            shapes: ['circle', 'heart'],
            scalar: 1.2
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors,
            shapes: ['circle', 'heart'],
            scalar: 1.2
        });
        
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
    
    // Big burst in the center
    confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.6 },
        colors: colors,
        shapes: ['circle', 'heart'],
        scalar: 1.5,
        ticks: 200
    });
}

// ========================================
// BACKGROUND EFFECTS
// ========================================

/**
 * Creates floating hearts in the background
 */
function createFloatingHearts() {
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '🩷', '❤️'];
    const heartCount = window.innerWidth < 480 ? 10 : 20;
    
    for (let i = 0; i < heartCount; i++) {
        createHeart(i * 500); // Stagger creation
    }
}

/**
 * Creates a single floating heart
 */
function createHeart(delay = 0) {
    setTimeout(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = ['💕', '💖', '💗', '💓', '💝', '🩷', '❤️'][Math.floor(Math.random() * 7)];
        
        // Random position and animation
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDuration = `${Math.random() * 5 + 5}s`; // 5-10s
        heart.style.fontSize = `${Math.random() * 15 + 15}px`; // 15-30px
        
        elements.heartsContainer.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(() => {
            heart.remove();
            createHeart(); // Create new heart to maintain count
        }, 10000);
    }, delay);
}

/**
 * Increases floating hearts for celebration
 */
function increaseFloatingHearts() {
    // Add more hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(() => createHeart(), i * 200);
    }
}

/**
 * Creates sparkle particles
 */
function createSparkles() {
    const sparkleCount = 15;
    
    for (let i = 0; i < sparkleCount; i++) {
        createSparkle();
    }
}

/**
 * Creates a single sparkle
 */
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${Math.random() * 2}s`;
    
    elements.sparklesContainer.appendChild(sparkle);
}

/**
 * Creates heart burst animations around agreement card
 */
function createHeartBursts() {
    const agreementCard = document.querySelector('.agreement-card');
    if (!agreementCard) return;
    
    const hearts = ['💕', '💖', '💗', '💝', '❤️', '🩷'];
    
    // Create bursts periodically
    const burstInterval = setInterval(() => {
        if (!document.querySelector('.agreement-card')) {
            clearInterval(burstInterval);
            return;
        }
        
        const rect = agreementCard.getBoundingClientRect();
        const heart = document.createElement('div');
        heart.className = 'heart-burst';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        
        // Random position around the card
        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 50;
        const x = rect.left + rect.width / 2 + Math.cos(angle) * distance;
        const y = rect.top + rect.height / 2 + Math.sin(angle) * distance;
        
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1000);
    }, 500);
}

// ========================================
// AUDIO
// ========================================

/**
 * Plays background music (only after user interaction)
 */
function playBackgroundMusic() {
    if (elements.bgMusic) {
        elements.bgMusic.volume = 0.3; // Low volume
        elements.bgMusic.play().catch(err => {
            console.log('Audio autoplay prevented:', err);
        });
    }
}

// ========================================
// EMAIL NOTIFICATION
// ========================================

/**
 * Initialize EmailJS with your public key
 */
function initEmailJS() {
    if (EMAILJS_CONFIG.ENABLED && EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY_HERE') {
        try {
            emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
            console.log('EmailJS initialized successfully');
        } catch (error) {
            console.error('EmailJS initialization failed:', error);
        }
    }
}

/**
 * Sends email notification when she says YES
 * Includes timestamp and device info
 */
async function sendYesNotification() {
    if (!EMAILJS_CONFIG.ENABLED || EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE') {
        console.log('Email notifications not configured. Skipping email.');
        return;
    }

    const templateParams = {
        to_email: EMAILJS_CONFIG.TO_EMAIL,
        from_name: 'Valentine Proposal 💕',
        subject: 'SHE SAID YES! 🎉',
        message: 'Vaishnavi just said YES to being your Valentine!',
        time: new Date().toLocaleString(),
        device: navigator.userAgent,
        url: window.location.href
    };

    try {
        const response = await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_ID,
            templateParams
        );
        console.log('Notification sent successfully!', response);
    } catch (error) {
        console.error('Failed to send notification:', error);
    }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Sleep utility for async delays
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ========================================
// EVENT LISTENERS & INITIALIZATION
// ========================================

/**
 * Initialize all functionality when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize EmailJS
    initEmailJS();
    
    // Start typewriter effect
    runTypewriterEffect();
    
    // Create background effects
    createFloatingHearts();
    createSparkles();
    
    // Continue button click
    elements.continueBtn.addEventListener('click', transitionToProposal);
    
    // YES button click
    elements.yesBtn.addEventListener('click', handleYesClick);
    
    // NO button hover (makes it impossible to click)
    elements.noBtn.addEventListener('mouseenter', handleNoButtonHover);
    elements.noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        handleNoButtonHover(e);
    }, { passive: false });
    
    // Also move on click attempt
    elements.noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleNoButtonHover(e);
    });
});

// Handle resize for responsive adjustments
window.addEventListener('resize', () => {
    // Reset NO button position on resize
    elements.noBtn.style.position = 'relative';
    elements.noBtn.style.left = 'auto';
    elements.noBtn.style.top = 'auto';
    elements.noBtn.style.transform = 'none';
});

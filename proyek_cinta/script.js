'use strict';

// ===== CONFIGURATION =====
const CONFIG = {
    BIRTHDAY_DATE: '2026-08-17', // YYYY-MM-DD
    DEFAULT_AGE: 26,
    SURPRISE_MESSAGES: [
        '🐣 Aku sayang banget sama kamu! 🐣',
        '🌸 Kamu imut banget hari ini! 🌸',
        '🎂 Selamat ulang tahun yang paling gemes! 🎂',
        '🧸 peluk erat dari aku! 🧸',
        '💖 you are my sunshine 💖',
        '🐼 jangan berubah ya, tetap lucu! 🐼',
        '🍰 hari ini spesial kayak kamu 🍰',
        '🎈 terima kasih sudah lahir ke dunia! 🎈'
    ],
    EXTRA_LOVE_MESSAGES: ['❤️‍🔥', '💗', '😘', '🥰', '💋'],
    CONFETTI_COUNT: 12,
    MESSAGE_DISPLAY_DURATION: 2000,
    AGE_RESET_DELAY: 3000,
};

// ===== DOM REFERENCES =====
const dom = {
    card: document.getElementById('birthdayCard'),
    loveButton: document.getElementById('loveButton'),
    surpriseButton: document.getElementById('surpriseButton'),
    loveCounter: document.getElementById('loveCounter'),
    surpriseBox: document.getElementById('surpriseBox'),
    ageDisplay: document.getElementById('ageDisplay'),
    birthdayDate: document.getElementById('birthdayDate'),
    body: document.body,
};

// ===== STATE =====
let state = {
    loveCount: 0,
    isSurpriseActive: false,
};

// ===== UTILITY FUNCTIONS =====
function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return age;
}

// ===== DOM MANIPULATION =====
function updateLoveCounter() {
    dom.loveCounter.textContent = state.loveCount;
    dom.loveCounter.setAttribute('aria-label', `${state.loveCount} kali cinta diberikan`);
}

function updateAge() {
    const age = calculateAge(CONFIG.BIRTHDAY_DATE);
    dom.ageDisplay.textContent = age > 0 ? age : CONFIG.DEFAULT_AGE;
}

function setSurpriseMessage(message) {
    dom.surpriseBox.innerHTML = `<span>✨</span> ${message} <span>✨</span>`;
}

function resetSurpriseMessage() {
    dom.surpriseBox.innerHTML = `<span aria-hidden="true">🐣</span> tekan tombol kejutan! <span aria-hidden="true">🐣</span>`;
}

function setBirthdayDate() {
    dom.birthdayDate.textContent = formatDate(CONFIG.BIRTHDAY_DATE);
}

// ===== EFFECTS =====
function createConfetti() {
    const emojis = ['🎉', '🎊', '💖', '🌸', '🐣', '🧸', '🍰', '🎈'];
    const fragment = document.createDocumentFragment();
    
    for (let i = 0; i < CONFIG.CONFETTI_COUNT; i++) {
        const span = document.createElement('span');
        span.textContent = getRandomElement(emojis);
        span.style.cssText = `
            position: fixed;
            font-size: ${(Math.random() * 2 + 1.2)}rem;
            left: ${(Math.random() * 90 + 5)}%;
            top: ${(Math.random() * 80 + 5)}%;
            pointer-events: none;
            z-index: 999;
            opacity: 0.8;
            transition: all 1.2s ease-out;
            transform: rotate(${Math.random() * 60 - 30}deg) scale(0.5);
        `;
        fragment.appendChild(span);
    }
    
    dom.body.appendChild(fragment);
    
    // Animate confetti
    const confettiElements = fragment.children;
    requestAnimationFrame(() => {
        for (const el of confettiElements) {
            el.style.transform = `translateY(${Math.random() * -200 - 50}px) rotate(${Math.random() * 200}deg) scale(1.2)`;
            el.style.opacity = '0';
        }
    });
    
    // Clean up
    setTimeout(() => {
        for (const el of confettiElements) {
            el.remove();
        }
    }, 1400);
}

function flashBackground() {
    dom.body.style.background = 'linear-gradient(145deg, #ffe0ec, #fccfdf)';
    setTimeout(() => {
        dom.body.style.background = 'linear-gradient(145deg, #ffe9f4 0%, #ffd9e8 100%)';
    }, 300);
}

function pulseCard() {
    dom.card.style.transition = 'transform 0.1s ease';
    dom.card.style.transform = 'scale(1.005)';
    setTimeout(() => {
        dom.card.style.transform = 'scale(1)';
    }, 120);
}

function animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 100);
}

// ===== HANDLERS =====
function handleLoveClick() {
    state.loveCount++;
    updateLoveCounter();
    animateButton(dom.loveButton);
    pulseCard();
    flashBackground();
    
    // Extra surprise every 5 clicks
    if (state.loveCount % 5 === 0) {
        const message = getRandomElement(CONFIG.EXTRA_LOVE_MESSAGES);
        dom.surpriseBox.innerHTML = `<span>${message}</span> kamu makin gemes! <span>${message}</span>`;
        setTimeout(resetSurpriseMessage, CONFIG.MESSAGE_DISPLAY_DURATION);
    }
}

function handleSurpriseClick() {
    const message = getRandomElement(CONFIG.SURPRISE_MESSAGES);
    setSurpriseMessage(message);
    animateButton(dom.surpriseButton);
    createConfetti();
    
    // Flash surprise box
    dom.surpriseBox.style.background = '#fcd5e3';
    dom.surpriseBox.style.border = '4px solid #ff8aa8';
    setTimeout(() => {
        dom.surpriseBox.style.background = '#ffe6ef';
        dom.surpriseBox.style.border = '3px dotted #f47194';
    }, 500);
    
    // Play with age (fun effect)
    const randomAge = Math.floor(Math.random() * 5) + 24;
    dom.ageDisplay.textContent = randomAge;
    setTimeout(() => {
        updateAge();
    }, CONFIG.AGE_RESET_DELAY);
    
    // Update button text temporarily
    dom.surpriseButton.innerHTML = '<span aria-hidden="true">🎁</span> Kejutan! ✨ <span aria-hidden="true">🎁</span>';
    setTimeout(() => {
        dom.surpriseButton.innerHTML = '<span aria-hidden="true">🎁</span> Kejutan! <span aria-hidden="true">🎁</span>';
    }, CONFIG.MESSAGE_DISPLAY_DURATION);
}

function handleCardDoubleClick() {
    dom.surpriseBox.innerHTML = '🌸💋 cium sayang! 💋🌸';
    setTimeout(resetSurpriseMessage, 1800);
    
    state.loveCount++;
    updateLoveCounter();
    pulseCard();
}

// ===== INITIALIZATION =====
function init() {
    // Set initial values
    setBirthdayDate();
    updateAge();
    updateLoveCounter();
    
    // Show welcome message
    setTimeout(() => {
        dom.surpriseBox.innerHTML = '💕 buat kamu yang paling lucu! 💕';
        setTimeout(resetSurpriseMessage, CONFIG.MESSAGE_DISPLAY_DURATION + 500);
    }, 500);
    
    // Register event listeners
    dom.loveButton.addEventListener('click', handleLoveClick);
    dom.surpriseButton.addEventListener('click', handleSurpriseClick);
    dom.card.addEventListener('dblclick', handleCardDoubleClick);
    
    // Accessibility: keyboard support for double-click
    dom.card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardDoubleClick();
        }
    });
    
    // Console greeting
    console.log('🥳 Happy Birthday untuk pasanganmu yang imut! 🎉');
    console.log('💖 Website ini dibuat dengan penuh cinta 💖');
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);
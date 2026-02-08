// Initialize variables
let noClickCount = 0;
let isMusicPlaying = true; // Default to playing
const noButtonTexts = [
    "No",
    "Are you sure?",
    "she told me put my heart",
    "bewafa bewafa",
    "Really? 😢",
    "Please reconsider",
    "My heart is breaking",
    "Last chance?",
    "Pretty please?",
    "Final attempt..."
];

// Initialize Swiper Carousel
const swiper = new Swiper('#photoCarousel', {
    slidesPerView: 1,
    spaceBetween: 0,
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    effect: 'fade',
    fadeEffect: {
        crossFade: true
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    keyboard: {
        enabled: true,
        onlyInViewport: true,
    },
    a11y: {
        prevSlideMessage: 'Previous slide',
        nextSlideMessage: 'Next slide',
    },
    on: {
        init: function() {
            // Start caption animations
            animateCaptions();
        }
    }
});

// Animate captions
function animateCaptions() {
    const captions = document.querySelectorAll('.slide-caption');
    captions.forEach((caption, index) => {
        setTimeout(() => {
            caption.style.animationDelay = `${index * 4}s`;
        }, 0);
    });
}

// Create floating hearts
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const heartCount = 8;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (12 + Math.random() * 8) + 's';
        const size = 16 + Math.random() * 8;
        heart.style.width = size + 'px';
        heart.style.height = size + 'px';
        heartsContainer.appendChild(heart);
    }
}

// Create rose petals
function createRosePetals() {
    const petalsContainer = document.createElement('div');
    petalsContainer.className = 'rose-petals';
    document.body.appendChild(petalsContainer);
    
    const petalCount = 10;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDelay = Math.random() * 20 + 's';
        petal.style.animationDuration = (18 + Math.random() * 12) + 's';
        const size = 12 + Math.random() * 6;
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        petalsContainer.appendChild(petal);
    }
}

// Audio control
const audioToggle = document.getElementById('audioToggle');
const bgMusic = document.getElementById('bgMusic');
const audioControl = document.querySelector('.audio-control');

audioToggle.addEventListener('click', toggleMusic);
audioControl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleMusic();
    }
});

function toggleMusic() {
    if (isMusicPlaying) {
        bgMusic.pause();
        audioToggle.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
        `;
        audioToggle.setAttribute('aria-label', 'Play background music');
    } else {
        bgMusic.play().catch(err => {
            console.log('Audio play failed:', err);
        });
        audioToggle.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                <line x1="23" y1="9" x2="17" y2="15"></line>
                <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
        `;
        audioToggle.setAttribute('aria-label', 'Pause background music');
    }
    isMusicPlaying = !isMusicPlaying;
}

// Yes button handler
const yesBtn = document.getElementById('yesBtn');
yesBtn.addEventListener('click', handleYesClick);
yesBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleYesClick();
    }
});

function handleYesClick() {
    // Trigger confetti
    triggerConfetti();
    
    // Get all images from carousel
    const carouselImages = document.querySelectorAll('.swiper-slide img');
    const imageSources = Array.from(carouselImages).map(img => img.src);
    
    // Create border images
    createBorderImages(imageSources);
    
    // Hide main content
    document.querySelector('.carousel-container').style.opacity = '0';
    document.querySelector('.hero-section').style.opacity = '0';
    document.querySelector('.hero-section').style.pointerEvents = 'none';
    
    // Show success page
    setTimeout(() => {
        const successPage = document.getElementById('successPage');
        successPage.classList.remove('hidden');
    }, 500);
}

// Create border images around success page
function createBorderImages(imageSources) {
    const borderContainer = document.getElementById('successBorderImages');
    borderContainer.innerHTML = ''; // Clear any existing images
    
    if (!imageSources || imageSources.length === 0) return;
    
    // Position images: 3 on top row, 3 on bottom row
    const positions = [
        // Top row - 3 images evenly spaced
        { side: 'top', position: 'left', left: '8%', top: '2%', transform: 'translateX(-50%)' },
        { side: 'top', position: 'center', left: '50%', top: '2%', transform: 'translateX(-50%)' },
        { side: 'top', position: 'right', right: '8%', top: '2%', transform: 'translateX(50%)' },
        // Bottom row - 3 images evenly spaced
        { side: 'bottom', position: 'left', left: '8%', bottom: '2%', transform: 'translateX(-50%)' },
        { side: 'bottom', position: 'center', left: '50%', bottom: '2%', transform: 'translateX(-50%)' },
        { side: 'bottom', position: 'right', right: '8%', bottom: '2%', transform: 'translateX(50%)' }
    ];
    
    // Use available images (up to 6)
    const imagesToShow = Math.min(imageSources.length, 6);
    for (let i = 0; i < imagesToShow; i++) {
        const pos = positions[i];
        const src = imageSources[i];
        
        const img = document.createElement('img');
        img.src = src;
        img.className = 'border-image';
        img.alt = 'Romantic moment';
        img.style.animationDelay = `${i * 0.15}s`;
        
        // Apply positioning
        if (pos.left !== undefined) img.style.left = pos.left;
        if (pos.right !== undefined) img.style.right = pos.right;
        if (pos.top !== undefined) img.style.top = pos.top;
        if (pos.bottom !== undefined) img.style.bottom = pos.bottom;
        if (pos.transform) img.style.transform = pos.transform;
        
        borderContainer.appendChild(img);
    }
}

// Confetti function
function triggerConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;
    
    const confettiConfig = {
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff6b9d', '#ffb3d1', '#ff4d7a', '#ff1744', '#ffffff']
    };
    
    function frame() {
        confetti({
            ...confettiConfig,
            origin: { 
                x: Math.random(),
                y: Math.random() * 0.5 + 0.3
            }
        });
        
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }
    
    frame();
    
    // Additional burst
    setTimeout(() => {
        confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff6b9d', '#ffb3d1', '#ff4d7a', '#ff1744']
        });
        confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff6b9d', '#ffb3d1', '#ff4d7a', '#ff1744']
        });
    }, 250);
}

// No button handler
const noBtn = document.getElementById('noBtn');
noBtn.addEventListener('click', handleNoClick);
noBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNoClick();
    }
});

function handleNoClick() {
    noClickCount++;
    
    // Make Yes button bigger each time No is clicked
    const yesBtn = document.getElementById('yesBtn');
    if (noClickCount <= 10) {
        // Remove all grow classes
        yesBtn.classList.remove('grow-1', 'grow-2', 'grow-3', 'grow-4', 'grow-5', 
                                'grow-6', 'grow-7', 'grow-8', 'grow-9', 'grow-10');
        // Add the appropriate grow class with smooth transition
        setTimeout(() => {
            yesBtn.classList.add(`grow-${noClickCount}`);
        }, 10);
        
        // Also increase font size and padding slightly for extra emphasis
        const baseSize = window.innerWidth <= 480 ? 2.0 : window.innerWidth <= 768 ? 2.4 : 2.8;
        const currentSize = baseSize + (noClickCount * 0.15);
        yesBtn.style.fontSize = `${currentSize}rem`;
        const basePadding = window.innerWidth <= 480 ? 25 : window.innerWidth <= 768 ? 28 : 32;
        const currentPadding = basePadding + (noClickCount * 2.5);
        const basePaddingX = window.innerWidth <= 480 ? 65 : window.innerWidth <= 768 ? 75 : 90;
        const currentPaddingX = basePaddingX + (noClickCount * 6);
        yesBtn.style.padding = `${currentPadding}px ${currentPaddingX}px`;
        
        // Add a subtle pulse animation when it grows
        yesBtn.style.animation = 'none';
        setTimeout(() => {
            yesBtn.style.animation = 'gradientShift 4s ease infinite';
        }, 50);
    }
    
    if (noClickCount <= noButtonTexts.length) {
        noBtn.textContent = noButtonTexts[noClickCount - 1];
        
        // Add wiggle animation
        noBtn.style.animation = 'none';
        setTimeout(() => {
            noBtn.style.animation = 'wiggle 0.6s ease-in-out';
        }, 10);
        
        // Move button to random position on screen
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        // Get button dimensions (accounting for current scale)
        const shrinkAmount = Math.max(0.55, 0.85 - (noClickCount * 0.03));
        const buttonWidth = noBtn.offsetWidth * shrinkAmount;
        const buttonHeight = noBtn.offsetHeight * shrinkAmount;
        
        // Calculate random position ensuring button stays on screen
        // Leave some padding from edges
        const padding = 30;
        const maxX = viewportWidth - buttonWidth - padding;
        const maxY = viewportHeight - buttonHeight - padding;
        const minX = padding;
        const minY = padding;
        
        const randomX = Math.random() * (maxX - minX) + minX;
        const randomY = Math.random() * (maxY - minY) + minY;
        
        // Set button to fixed positioning and move it
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.right = 'auto';
        noBtn.style.bottom = 'auto';
        noBtn.style.margin = '0';
        noBtn.style.transform = `scale(${shrinkAmount})`;
        noBtn.style.opacity = Math.max(0.6, 0.85 - (noClickCount * 0.025));
        noBtn.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        noBtn.style.zIndex = '1000';
    }
    
    // If clicked 10 times, reset or change behavior
    if (noClickCount >= 10) {
        noBtn.textContent = "Okay, fine... Yes!";
        noBtn.classList.add('btn-yes');
        noBtn.classList.remove('btn-no');
        noBtn.style.background = 'linear-gradient(135deg, #ffb3d1 0%, #ff7ba8 100%)';
        noBtn.style.transform = 'scale(1)';
        noBtn.style.opacity = '1';
        noBtn.style.fontSize = '2rem';
        noBtn.style.padding = '25px 60px';
        noBtn.addEventListener('click', handleYesClick, { once: true });
    }
}



// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    createRosePetals();
    
    // Set initial audio button to pause icon (since audio will be playing)
    audioToggle.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
            <line x1="23" y1="9" x2="17" y2="15"></line>
            <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>
    `;
    audioToggle.setAttribute('aria-label', 'Pause background music');
    
    // Start audio muted, then unmute after it starts playing
    bgMusic.muted = true;
    bgMusic.volume = 0;
    
    // Try to play audio
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            // Audio started playing - now unmute and fade in volume
            isMusicPlaying = true;
            bgMusic.muted = false;
            // Fade in volume smoothly
            let volume = 0;
            const fadeInterval = setInterval(() => {
                volume += 0.1;
                if (volume >= 1) {
                    volume = 1;
                    clearInterval(fadeInterval);
                }
                bgMusic.volume = volume;
            }, 100);
        }).catch(err => {
            // Autoplay was prevented - try on first user interaction
            isMusicPlaying = false;
            bgMusic.muted = false;
            bgMusic.volume = 1;
            
            // Update button to play icon
            audioToggle.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                </svg>
            `;
            audioToggle.setAttribute('aria-label', 'Play background music');
            
            // Try to play on any user interaction
            const tryPlayOnInteraction = () => {
                bgMusic.play().then(() => {
                    isMusicPlaying = true;
                    audioToggle.innerHTML = `
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                            <line x1="23" y1="9" x2="17" y2="15"></line>
                            <line x1="17" y1="9" x2="23" y2="15"></line>
                        </svg>
                    `;
                    audioToggle.setAttribute('aria-label', 'Pause background music');
                }).catch(() => {});
            };
            
            // Try on various user interactions
            document.addEventListener('click', tryPlayOnInteraction, { once: true });
            document.addEventListener('touchstart', tryPlayOnInteraction, { once: true });
            document.addEventListener('mousemove', tryPlayOnInteraction, { once: true });
        });
    }
    
    // Lazy load images
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
    
    // Add smooth transitions
    document.querySelector('.carousel-container').style.transition = 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    document.querySelector('.hero-section').style.transition = 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
});

// Handle touch events for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swipe left - next slide
        swiper.slideNext();
    }
    if (touchEndX > touchStartX + 50) {
        // Swipe right - previous slide
        swiper.slidePrev();
    }
}


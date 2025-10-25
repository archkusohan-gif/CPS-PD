// Presentation State
let currentSlide = 1;
const totalSlides = 17;
let isAutoPlay = true;
let autoPlayInterval;
let autoPlaySpeed = 5000;

// Enhanced animation state
let particleAnimations = [];

// Initialize presentation
document.addEventListener('DOMContentLoaded', () => {
    initializeSlideIndicators();
    initializeEventListeners();
    initializeCharts();
    updateSlideCounter();
    animateCurrentSlide();
    startAutoPlay(); // Auto-start presentation
    createEnhancedParticles();
});

// Create enhanced particle effects
function createEnhancedParticles() {
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, index) => {
        if ([0, 2, 3, 9, 16].includes(index)) { // Key slides with extra effects
            const particleContainer = document.createElement('div');
            particleContainer.className = 'enhanced-particles';
            particleContainer.style.cssText = 'position: absolute; width: 100%; height: 100%; top: 0; left: 0; pointer-events: none; overflow: hidden;';
            
            for (let i = 0; i < 20; i++) {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: absolute;
                    width: ${Math.random() * 4 + 2}px;
                    height: ${Math.random() * 4 + 2}px;
                    background: ${['#00D4FF', '#00FF88', '#FFD700'][Math.floor(Math.random() * 3)]};
                    border-radius: 50%;
                    left: ${Math.random() * 100}%;
                    bottom: -10px;
                    animation: particleFloat ${Math.random() * 5 + 8}s linear infinite;
                    animation-delay: ${Math.random() * 3}s;
                    opacity: ${Math.random() * 0.5 + 0.5};
                    box-shadow: 0 0 10px currentColor;
                `;
                particleContainer.appendChild(particle);
            }
            
            slide.querySelector('.slide-content').style.position = 'relative';
            slide.querySelector('.slide-content').insertBefore(particleContainer, slide.querySelector('.slide-content').firstChild);
        }
    });
}

// Create slide indicators
function initializeSlideIndicators() {
    const indicatorsContainer = document.getElementById('slideIndicators');
    for (let i = 1; i <= totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'indicator-dot';
        if (i === 1) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(dot);
    }
}

// Event listeners
function initializeEventListeners() {
    // Navigation buttons
    document.getElementById('prevBtn').addEventListener('click', previousSlide);
    document.getElementById('nextBtn').addEventListener('click', nextSlide);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') previousSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    
    // Play/Pause button
    document.getElementById('playPauseBtn').addEventListener('click', toggleAutoPlay);
    
    // Speed select
    document.getElementById('speedSelect').addEventListener('change', (e) => {
        autoPlaySpeed = parseInt(e.target.value);
        if (isAutoPlay) {
            stopAutoPlay();
            startAutoPlay();
        }
    });
    
    // Fullscreen button
    document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);
}

// Navigation functions
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}

function previousSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        updateSlide();
    }
}

function goToSlide(slideNumber) {
    if (slideNumber >= 1 && slideNumber <= totalSlides) {
        currentSlide = slideNumber;
        updateSlide();
    }
}

function updateSlide() {
    // Update active slide with enhanced transitions
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index + 1 === currentSlide) {
            slide.classList.add('active');
            // Add slide-specific effects
            enhanceSlideSpecificEffects(slide, index + 1);
        }
    });
    
    // Update indicators
    const dots = document.querySelectorAll('.indicator-dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index + 1 === currentSlide) {
            dot.classList.add('active');
        }
    });
    
    // Update counter
    updateSlideCounter();
    
    // Trigger animations and counters with dramatic timing
    enhanceTransition();
    setTimeout(() => {
        animateCurrentSlide();
    }, 100);
}

// Slide-specific enhancement effects
function enhanceSlideSpecificEffects(slide, slideNumber) {
    // Add dramatic effects for key slides
    const slideContent = slide.querySelector('.slide-content');
    if (!slideContent) return;
    
    switch(slideNumber) {
        case 1: // Title slide
            const logo = slide.querySelector('.logo');
            if (logo) {
                setTimeout(() => addExplosionEffect(logo), 200);
            }
            break;
        case 2: // Problem slide
            const problemBoxes = slide.querySelectorAll('.problem-box');
            problemBoxes.forEach((box, i) => {
                setTimeout(() => {
                    box.style.animation = 'none';
                    setTimeout(() => {
                        box.style.animation = 'slideIn 0.6s ease forwards, pulse 2s ease infinite';
                        box.style.animationDelay = `${i * 0.15}s, ${i * 0.15 + 0.6}s`;
                    }, 10);
                }, 300);
            });
            break;
        case 3: // Transformation slide
            const roiBadge = slide.querySelector('.roi-badge');
            if (roiBadge) {
                setTimeout(() => addExplosionEffect(roiBadge), 1500);
            }
            break;
        case 17: // CTA slide
            const ctaButton = slide.querySelector('.cta-button');
            if (ctaButton) {
                setTimeout(() => {
                    ctaButton.style.animation = 'glow 1.5s ease infinite, bounce 2s ease-in-out infinite';
                }, 500);
            }
            break;
    }
}

function updateSlideCounter() {
    document.getElementById('slideCounter').textContent = `Slide ${currentSlide} / ${totalSlides}`;
}

// Auto-play functions
function toggleAutoPlay() {
    const playIcon = document.querySelector('.play-icon');
    const pauseIcon = document.querySelector('.pause-icon');
    
    if (isAutoPlay) {
        stopAutoPlay();
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    } else {
        startAutoPlay();
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    }
}

function startAutoPlay() {
    isAutoPlay = true;
    // Update play/pause button state
    const playIcon = document.querySelector('.play-icon');
    const pauseIcon = document.querySelector('.pause-icon');
    if (playIcon && pauseIcon) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    }
    
    autoPlayInterval = setInterval(() => {
        if (currentSlide < totalSlides) {
            nextSlide();
        } else {
            currentSlide = 1;
            updateSlide();
        }
    }, autoPlaySpeed);
}

function stopAutoPlay() {
    isAutoPlay = false;
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
}

// Fullscreen
function toggleFullscreen() {
    const elem = document.querySelector('.presentation-container');
    if (!document.fullscreenElement) {
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// Animation functions
function animateCurrentSlide() {
    const currentSlideElement = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
    if (!currentSlideElement) return;
    
    // Trigger counter animations
    const counters = currentSlideElement.querySelectorAll('.animate-counter');
    counters.forEach(counter => {
        animateCounter(counter);
    });
    
    // Initialize charts on slide 8
    if (currentSlide === 8) {
        setTimeout(() => {
            initializeCharts();
        }, 500);
    }
}

// Enhanced counter animation with sound effects
function animateCounter(element) {
    const text = element.textContent;
    const numbers = text.match(/[\d,]+/g);
    
    if (!numbers) return;
    
    numbers.forEach(numStr => {
        const targetValue = parseInt(numStr.replace(/,/g, ''));
        if (isNaN(targetValue)) return;
        
        let currentValue = 0;
        const increment = targetValue / 60;
        const duration = 2500;
        const stepTime = duration / 60;
        
        // Add visual emphasis
        element.style.transform = 'scale(1)';
        element.style.transition = 'transform 0.3s ease';
        
        const counter = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(counter);
                // Celebration effect on completion
                element.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    element.style.transform = 'scale(1)';
                }, 300);
            }
            
            const formattedValue = Math.floor(currentValue).toLocaleString();
            element.textContent = text.replace(numStr, formattedValue);
        }, stepTime);
    });
}

// Add explosion effect to elements
function addExplosionEffect(element) {
    element.style.animation = 'none';
    setTimeout(() => {
        element.style.animation = 'explode 0.8s ease forwards';
    }, 10);
}

// Enhance slide transitions
function enhanceTransition() {
    const currentSlideElement = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
    if (currentSlideElement) {
        // Add entrance effect
        currentSlideElement.style.animation = 'none';
        setTimeout(() => {
            currentSlideElement.style.animation = 'fadeIn 1s ease forwards';
        }, 10);
    }
}

// Add dynamic text effects
function addDynamicTextEffects() {
    const powerStatements = document.querySelectorAll('.power-statement, .average-banner, .total-profit');
    powerStatements.forEach(statement => {
        statement.style.transition = 'all 0.3s ease';
    });
}

// Chart.js initialization with enhanced styling
function initializeCharts() {
    // Revenue trend chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx && !revenueCtx.chart) {
        revenueCtx.chart = new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue Growth',
                    data: [180000, 195000, 215000, 235000, 250000, 265000],
                    borderColor: '#00FF88',
                    backgroundColor: 'rgba(0, 255, 136, 0.2)',
                    borderWidth: 4,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    pointBackgroundColor: '#00FF88',
                    pointBorderColor: '#FFFFFF',
                    pointBorderWidth: 2,
                    pointHoverBackgroundColor: '#FFD700',
                    pointHoverBorderColor: '#FFFFFF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            color: '#E0E0E0',
                            callback: function(value) {
                                return '$' + (value / 1000) + 'K';
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#E0E0E0'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }
    
    // Revenue breakdown donut chart
    const breakdownCtx = document.getElementById('breakdownChart');
    if (breakdownCtx && !breakdownCtx.chart) {
        breakdownCtx.chart = new Chart(breakdownCtx, {
            type: 'doughnut',
            data: {
                labels: ['Hourly', 'Daily', 'Monthly', 'Premium'],
                datasets: [{
                    data: [45, 30, 20, 5],
                    backgroundColor: [
                        '#00D4FF',
                        '#00FF88',
                        '#FFD700',
                        '#FF6B35'
                    ],
                    borderWidth: 3,
                    borderColor: '#001F3F',
                    hoverOffset: 15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#E0E0E0',
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
    }
}

// Enhanced parking grid animation (Slide 5)
setInterval(() => {
    const spots = document.querySelectorAll('.slide[data-slide="5"] .spot');
    if (spots.length > 0 && document.querySelector('.slide[data-slide="5"].active')) {
        // Animate multiple spots
        for (let i = 0; i < 2; i++) {
            setTimeout(() => {
                const randomSpot = spots[Math.floor(Math.random() * spots.length)];
                const classes = ['available', 'reserved', 'premium', 'occupied'];
                const randomClass = classes[Math.floor(Math.random() * classes.length)];
                
                randomSpot.style.transition = 'all 0.5s ease';
                randomSpot.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    randomSpot.className = 'spot ' + randomClass;
                    randomSpot.style.transform = 'scale(1)';
                }, 200);
            }, i * 500);
        }
    }
}, 1800);

// Enhanced garage map animation (Slide 7)
setInterval(() => {
    const mapSpots = document.querySelectorAll('.slide[data-slide="7"] .map-spot');
    if (mapSpots.length > 0 && document.querySelector('.slide[data-slide="7"].active')) {
        // Animate with ripple effect
        const randomSpot = mapSpots[Math.floor(Math.random() * mapSpots.length)];
        const classes = ['available', 'reserved', 'occupied'];
        const randomClass = classes[Math.floor(Math.random() * classes.length)];
        
        randomSpot.style.transition = 'all 0.3s ease';
        randomSpot.style.transform = 'scale(1.3)';
        randomSpot.style.zIndex = '10';
        
        setTimeout(() => {
            randomSpot.className = 'map-spot ' + randomClass;
            randomSpot.style.transform = 'scale(1)';
            randomSpot.style.zIndex = '1';
        }, 150);
    }
}, 1200);

// Add pulsing effect to key metrics
setInterval(() => {
    const urgencyElement = document.querySelector('.slide[data-slide="17"] .urgency-banner');
    if (urgencyElement && document.querySelector('.slide[data-slide="17"].active')) {
        urgencyElement.style.transform = 'scale(1.05)';
        setTimeout(() => {
            urgencyElement.style.transform = 'scale(1)';
        }, 300);
    }
}, 2000);
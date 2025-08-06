document.addEventListener('DOMContentLoaded', () => {
    // Initialize elements
    const elements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        loveCounter: document.querySelector('.love-counter p'),
        gallery: document.getElementById('memoryGallery'),
        quotes: document.querySelectorAll('.quote-text'),
        dots: document.querySelectorAll('.dot')
    };

    // Counter animation function
    function animateNumber(elementId, finalValue) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let current = 0;
        const duration = 2000;
        const increment = finalValue / (duration / 16);

        function animate() {
            current += increment;
            if (current >= finalValue) {
                element.textContent = finalValue;
                return;
            }
            element.textContent = Math.floor(current);
            requestAnimationFrame(animate);
        }

        animate();
    }

    // Love counter initialization with fixed values
    function initializeLoveCounter() {
        if (elements.days) {
            animateNumber('days', 128);
            elements.days.style.animation = 'pulseNumber 2s infinite';
        }
        if (elements.hours) animateNumber('hours', 0);
        if (elements.minutes) animateNumber('minutes', 0);
        
        if (elements.loveCounter) {
            elements.loveCounter.innerHTML = '128 Days of Pure Love ❤️';
        }
    }

    // Quote carousel functionality
    function initializeQuoteCarousel() {
        if (!elements.quotes.length || !elements.dots.length) return;

        let currentQuote = 0;

        function showQuote(index) {
            elements.quotes.forEach(quote => {
                quote.style.opacity = '0';
                quote.style.transform = 'translateY(20px)';
                quote.style.visibility = 'hidden';
            });
            elements.dots.forEach(dot => dot.classList.remove('active'));

            elements.quotes[index].style.opacity = '1';
            elements.quotes[index].style.transform = 'translateY(0)';
            elements.quotes[index].style.visibility = 'visible';
            elements.dots[index].classList.add('active');
        }

        // Show first quote and start rotation
        showQuote(0);
        setInterval(() => {
            currentQuote = (currentQuote + 1) % elements.quotes.length;
            showQuote(currentQuote);
        }, 4000);

        // Add dot click handlers
        elements.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentQuote = index;
                showQuote(currentQuote);
            });
        });
    }

    // Initialize typed.js
    if (document.getElementById('typedMessage')) {
        new Typed('#typedMessage', {
            strings: [
                '<span style="font-size: 2.5rem">Happy Birthday My Love! 🎂</span>',
                '<span style="font-size: 2.5rem">You make my life complete ❤️</span>',
                '<span style="font-size: 2.5rem">Thank you for being my everything 💑</span>',
                '<span style="font-size: 2.5rem">I love you more each day 💕</span>'
            ],
            typeSpeed: 100,        // Slowed down typing speed (was 50)
            backSpeed: 50,         // Slowed down erasing speed (was 30)
            backDelay: 3000,       // Increased delay before erasing (was 2000)
            startDelay: 1000,      // Increased initial delay (was 500)
            loop: true,
            showCursor: true,
            cursorChar: '❤️',
            contentType: 'html',
            smartBackspace: true,  // Only delete what needs to be deleted
            fadeOut: true,         // Add fade effect
            fadeOutClass: 'typed-fade-out',
            fadeOutDelay: 500      // Delay before fading out
        });
    }

    // Initialize all components
    initializeLoveCounter();
    initializeQuoteCarousel();
    
    // Music player functionality
    const music = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicToggle');
    
    musicBtn.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            musicBtn.classList.add('playing');
        } else {
            music.pause();
            musicBtn.classList.remove('playing');
        }
    });

    // Create floating hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.className = 'floating-heart';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 2 + 's';
        document.querySelector('.floating-hearts').appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }

    setInterval(createHeart, 300);

    // Add any initialization code here

    updateLoveCounter();
    setInterval(updateLoveCounter, 60000); // Update every minute

    // Initialize typed.js
    const typed = new Typed('#typedMessage', {
        strings: [
            '<span style="font-size: 3rem">Happy Birthday My Love! 🎂</span>',
            '<span style="font-size: 3rem">You make my life complete ❤️</span>',
            '<span style="font-size: 3rem">Thank you for being my everything 💑</span>',
            '<span style="font-size: 3rem">I love you more each day 💕</span>'
        ],
        typeSpeed: 100,        // Slowed down typing speed (was 50)
        backSpeed: 50,         // Slowed down erasing speed (was 30)
        backDelay: 3000,       // Increased delay before erasing (was 2000)
        startDelay: 1000,      // Increased initial delay (was 500)
        loop: true,
        showCursor: true,
        cursorChar: '❤️',
        contentType: 'html',
        smartBackspace: true,  // Only delete what needs to be deleted
        fadeOut: true,         // Add fade effect
        fadeOutClass: 'typed-fade-out',
        fadeOutDelay: 500      // Delay before fading out
    });

    // Initialize quote carousel
    const quotes = document.querySelectorAll('.quote-text');
    const dots = document.querySelectorAll('.dot');
    let currentQuote = 0;

    function showQuote(index) {
        // Hide all quotes
        quotes.forEach(quote => {
            quote.classList.remove('active');
            quote.style.visibility = 'hidden';
        });
        
        // Show selected quote
        quotes[index].classList.add('active');
        quotes[index].style.visibility = 'visible';
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    // Show first quote immediately
    showQuote(0);

    // Auto rotate quotes
    setInterval(() => {
        currentQuote = (currentQuote + 1) % quotes.length;
        showQuote(currentQuote);
    }, 4000);

    // Add click handlers for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentQuote = index;
            showQuote(currentQuote);
        });
    });

    // Ensure counter is visible with animation
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');

    // Animate counter from 0 to target
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50; // Divide animation into 50 steps
        const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(interval);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 40);
    }

    // Start counter animations
    animateCounter(daysElement, 128);
    animateCounter(hoursElement, 0);
    animateCounter(minutesElement, 0);

    // Add CSS class for fade-in animation
    document.querySelectorAll('.fade-in').forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Gallery functionality
const images = [
    {
        src: "WhatsApp Image 2025-04-01 at 09.19.45_dcbfaee1.jpg",
        caption: "Our First Date ❤️"
    },
    {
        src: "WhatsApp Image 2025-04-01 at 09.19.46_28eecffe.jpg",
        caption: "Sweet Memories ✨"
    },
    {
        src: "WhatsApp Image 2025-04-01 at 09.19.46_de69f473.jpg",
        caption: "Beautiful Moments 💑"
    },
    {
        src: "IMG-20250401-WA0009.jpg",
        caption: "Romantic Evening 🌟"
    },
    {
        src: "IMG-20250401-WA0010.jpg",
        caption: "Our Special Day 💕"
    },
    {
        src: "IMG-20250401-WA0011.jpg",
        caption: "Adventure Together 🌈"
    },
    {
        src: "WhatsApp Image 2025-04-01 at 11.22.01_432fd911.jpg",
        caption: "Sweet Memories ❤️"
    },
    {
        src: "WhatsApp Image 2025-04-01 at 11.03.11_ae2c5299.jpg",
        caption: "Our Love Story 📖"
    },
    {
        src: "WhatsApp Image 2025-04-01 at 11.22.01_bde10eaa.jpg",
        caption: "Cherished Moments 💖"
    },
    {
        src: "WhatsApp Image 2025-04-01 at 11.22.03_35ae8656.jpg",
        caption: "Every Moment Together 💫"
    },
    {
        src: "WhatsApp Image 2025-04-01 at 11.22.02_456437f9.jpg",
        caption: "Forever & Always 💝"
    },
    {
        src: "WhatsApp Image 2025-04-01 at 11.22.03_ce11cbfa.jpg",
        caption: "My Greatest Blessing 🌟"
    }
];

let currentImageIndex = 0;

function showMemories() {
    const gallery = document.getElementById('memoryGallery');
    gallery.style.display = 'block';
    setTimeout(() => {
        gallery.style.opacity = '1';
    }, 10);
}

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const img = lightbox.querySelector('img');
    const caption = lightbox.querySelector('.lightbox-caption');
    
    if (!img || !caption) return; // Guard clause
    
    img.src = images[currentImageIndex].src;
    caption.textContent = images[currentImageIndex].caption;
    
    lightbox.style.display = 'block';
    setTimeout(() => {
        lightbox.style.opacity = '1';
    }, 10);
    
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.opacity = '0';
    setTimeout(() => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

function changeImage(direction) {
    currentImageIndex = (currentImageIndex + direction + images.length) % images.length;
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const caption = lightbox.querySelector('.lightbox-caption');
    
    if (!img || !caption) return;
    
    img.style.opacity = '0';
    setTimeout(() => {
        img.src = images[currentImageIndex].src;
        caption.textContent = images[currentImageIndex].caption;
        img.style.opacity = '1';
    }, 200);
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (document.getElementById('lightbox').style.display === 'block') {
        if (e.key === 'ArrowLeft') changeImage(-1);
        if (e.key === 'ArrowRight') changeImage(1);
        if (e.key === 'Escape') closeLightbox();
    }
});

// Add this to your existing JavaScript
function updateLoveCounter() {
    // Set fixed values for 128 days
    const days = 128;
    const hours = 0;
    const minutes = 0;

    // Animate the numbers
    animateNumber('days', days);
    
    // Add special message for 128 days
    const loveCounter = document.querySelector('.love-counter p');
    loveCounter.innerHTML = '128 Days of Pure Love ❤️';
    
    // Add sparkle animation to the number
    const daysSpan = document.getElementById('days');
    daysSpan.style.animation = 'pulseNumber 2s infinite';
}

function animateNumber(elementId, final) {
    const element = document.getElementById(elementId);
    const duration = 2000; // 2 seconds
    const start = 0;
    const increment = final / (duration / 16);
    let current = start;

    const animate = () => {
        current += increment;
        if (current >= final) {
            element.textContent = final;
            return;
        }
        element.textContent = Math.floor(current);
        requestAnimationFrame(animate);
    };

    animate();
}

// Call the counter update when page loads
document.addEventListener('DOMContentLoaded', () => {
    updateLoveCounter();
});


// Initialize particles
particlesJS('particles-js',
    {
      "particles": {
        "number": {
          "value": 50,
          "density": {
            "enable": true,
            "value_area": 800
          }
        },
        "color": {
          "value": "#ffffff"
        },
        "shape": {
          "type": "heart"
        },
        "opacity": {
          "value": 0.5,
          "random": true
        },
        "size": {
          "value": 5,
          "random": true
        },
        "move": {
          "enable": true,
          "speed": 3,
          "direction": "none",
          "random": true,
          "straight": false,
          "out_mode": "out",
          "bounce": false
        }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": {
          "onhover": {
            "enable": true,
            "mode": "repulse"
          },
          "onclick": {
            "enable": true,
            "mode": "push"
          },
          "resize": true
        }
      },
      "retina_detect": true
    }
  );
  
  // Add floating butterflies
  function createButterflies() {
      const container = document.querySelector('.butterfly-container');
      const colors = ['#ff69b4', '#ff1493', '#ffd700'];
      
      setInterval(() => {
          const butterfly = document.createElement('div');
          butterfly.className = 'butterfly';
          butterfly.innerHTML = '🦋';
          butterfly.style.left = '-50px';
          butterfly.style.top = Math.random() * window.innerHeight + 'px';
          butterfly.style.color = colors[Math.floor(Math.random() * colors.length)];
          container.appendChild(butterfly);
          
          setTimeout(() => butterfly.remove(), 20000);
      }, 3000);
  }
  
  // Initialize romantic features
  document.addEventListener('DOMContentLoaded', () => {
      createButterflies();
      initializeQuoteCarousel();
      // ...existing code...
  });

document.addEventListener('DOMContentLoaded', () => {
    // Initialize typed text
    const typed = new Typed('#typedMessage', {
        strings: [
            '<span style="font-size: 2rem">Happy Birthday My Love! 🎂</span>',
            '<span style="font-size: 2rem">You make my life complete ❤️</span>',
            '<span style="font-size: 2rem">Thank you for being my everything 💑</span>',
            '<span style="font-size: 2rem">I love you more each day 💕</span>'
        ],
        typeSpeed: 100,        // Slowed down typing speed (was 50)
        backSpeed: 100,         // Slowed down erasing speed (was 30)
        backDelay: 3000,       // Increased delay before erasing (was 2000)
        startDelay: 1000,      // Increased initial delay (was 500)
        loop: true,
        showCursor: true,
        cursorChar: '❤️',
        contentType: 'html',
        smartBackspace: true,  // Only delete what needs to be deleted
        fadeOut: true,         // Add fade effect
        fadeOutClass: 'typed-fade-out',
        fadeOutDelay: 500      // Delay before fading out
    });

    // Quote carousel functionality
    function initializeQuoteCarousel() {
        const quotes = document.querySelectorAll('.quote-text');
        const dots = document.querySelectorAll('.dot');
        let currentQuote = 0;

        function showQuote(index) {
            quotes.forEach(quote => {
                quote.style.opacity = '0';
                quote.style.transform = 'translateY(20px)';
                quote.style.visibility = 'hidden';
            });
            dots.forEach(dot => dot.classList.remove('active'));

            quotes[index].style.opacity = '1';
            quotes[index].style.transform = 'translateY(0)';
            quotes[index].style.visibility = 'visible';
            dots[index].classList.add('active');
        }

        // Show first quote and start carousel
        showQuote(0);
        setInterval(() => {
            currentQuote = (currentQuote + 1) % quotes.length;
            showQuote(currentQuote);
        }, 4000);

        // Add click handlers for dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentQuote = index;
                showQuote(currentQuote);
            });
        });
    }

    // Fixed counter animation
    function animateNumber(element, target) {
        if (!element) return; // Guard clause for null elements
        
        let current = 0;
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16);
        
        function animate() {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                return;
            }
            element.textContent = Math.floor(current);
            requestAnimationFrame(animate);
        }
        
        animate();
    }

    // Initialize fixed counter
    function initializeCounter() {
        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');

        if (daysElement) animateNumber(daysElement, 128);
        if (hoursElement) animateNumber(hoursElement, 0);
        if (minutesElement) animateNumber(minutesElement, 0);
    }

    // Music player functionality
    function initializeMusicPlayer() {
        const audio = document.getElementById('bgMusic');
        const musicBtn = document.getElementById('musicToggle');
        const songTitle = document.getElementById('songTitle');

        // Create playlist
        const playlist = [
            {
                title: "Our Special Song ❤️",
                src: "ssstik.io_1742479555775.mp3" // Make sure this file exists in your project folder
            }
        ];

        let currentSongIndex = 0;

        // Function to load and play song
        function loadSong() {
            audio.src = playlist[currentSongIndex].src;
            songTitle.textContent = playlist[currentSongIndex].title;
            
            // Add error handling for audio loading
            audio.addEventListener('error', (e) => {
                console.error('Error loading audio file:', e);
                alert('Could not load audio file. Please check if the file exists.');
            });
        }

        if (musicBtn && audio) {
            // Load initial song
            loadSong();

            musicBtn.addEventListener('click', () => {
                const playPromise = audio.play();

                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        // Audio started playing successfully
                        musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
                        musicBtn.classList.add('playing');
                    }).catch(error => {
                        // Auto-play was prevented or there was an error
                        console.error('Error playing audio:', error);
                        musicBtn.innerHTML = '<i class="fas fa-music"></i>';
                        musicBtn.classList.remove('playing');
                    });
                }
            });

            // Toggle play/pause
            musicBtn.addEventListener('click', () => {
                if (audio.paused) {
                    audio.play()
                        .then(() => {
                            musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
                            musicBtn.classList.add('playing');
                        })
                        .catch(error => {
                            console.error('Error playing audio:', error);
                        });
                } else {
                    audio.pause();
                    musicBtn.innerHTML = '<i class="fas fa-music"></i>';
                    musicBtn.classList.remove('playing');
                }
            });
        }
    }

    // Initialize all components
    initializeCounter();
    initializeQuoteCarousel();
    initializeMusicPlayer();

    // Create floating hearts animation
    function createFloatingHearts() {
        const container = document.querySelector('.floating-hearts');
        if (!container) return;

        setInterval(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.className = 'floating-heart';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 5000);
        }, 300);
    }

    createFloatingHearts();
});

document.addEventListener('DOMContentLoaded', () => {
    // Initialize music player
    const playlist = [
        {
            title: "Our Special Song ❤️",
            src: "ssstik.io_1742479555775.mp3"
        }
    ];

    let currentSongIndex = 0;
    let isPlaying = false;

    const audio = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const prevBtn = document.getElementById('prevSong');
    const nextBtn = document.getElementById('nextSong');
    const songTitle = document.getElementById('songTitle');

    function loadSong(song) {
        audio.src = song.src;
        songTitle.textContent = song.title;
    }

    function playSong() {
        musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
        musicToggle.classList.add('playing');
        audio.play().catch(e => console.error('Error playing audio:', e));
        isPlaying = true;
    }

    function pauseSong() {
        musicToggle.innerHTML = '<i class="fas fa-music"></i>';
        musicToggle.classList.remove('playing');
        audio.pause();
        isPlaying = false;
    }

    // Event Listeners
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    });

    prevBtn.addEventListener('click', () => {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            currentSongIndex = playlist.length - 1;
        }
        loadSong(playlist[currentSongIndex]);
        if (isPlaying) {
            playSong();
        }
    });

    nextBtn.addEventListener('click', () => {
        currentSongIndex++;
        if (currentSongIndex > playlist.length - 1) {
            currentSongIndex = 0;
        }
        loadSong(playlist[currentSongIndex]);
        if (isPlaying) {
            playSong();
        }
    });

    // Load initial song
    loadSong(playlist[currentSongIndex]);

    // Handle audio errors
    audio.addEventListener('error', (e) => {
        console.error('Audio error:', e);
        alert('Could not load audio file. Please check if the file exists.');
    });

    // ...existing code...
});
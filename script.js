document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------
       1. CUSTOM CURSOR
    ------------------------- */
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursor-follower');
    
    // Disable custom cursor on touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Slight delay for follower
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 50);
        });

        // Hover effects on interactive elements
        const interactives = document.querySelectorAll('a, button, .gallery-card, .timeline-content');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovering');
                cursorFollower.classList.add('hovering');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovering');
                cursorFollower.classList.remove('hovering');
            });
        });
    }

    /* -------------------------
       2. LOADER
    ------------------------- */
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.visibility = 'hidden';
            // Start typing effect after loader
            typeWriter();
        }, 800);
    }, 3000); // 3 seconds as requested

    /* -------------------------
       3. TYPING ANIMATION
    ------------------------- */
    const textToType = "Wishing you endless happiness, beautiful memories, and a wonderful year ahead.";
    const typingElement = document.getElementById('typing-text');
    let i = 0;
    
    function typeWriter() {
        if (i < textToType.length) {
            typingElement.innerHTML += textToType.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }

    /* -------------------------
       4. PROGRESS BAR & NAV HIGHLIGHT
    ------------------------- */
    const progressBar = document.getElementById('progress-bar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Progress bar
        let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";

        // Navigation highlight
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });

        // Final surprise trigger
        if (Math.ceil(winScroll + window.innerHeight) >= document.documentElement.scrollHeight - 50) {
            triggerFinalSurprise();
        }
    });

    /* -------------------------
       5. SCROLL REVEAL ANIMATIONS
    ------------------------- */
    const revealElements = document.querySelectorAll('[class*="reveal-"]');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('revealed');
                
                // Trigger handwriting when message section is reached
                if (entry.target.classList.contains('message-card')) {
                    const sentences = entry.target.querySelectorAll('.sentence');
                    sentences.forEach((sentence, index) => {
                        setTimeout(() => {
                            sentence.classList.add('visible');
                        }, index * 800); // Animate separately
                    });
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* -------------------------
       6. 3D TILT EFFECT
    ------------------------- */
    const tiltElements = document.querySelectorAll('.tilt-element');
    
    if (!isTouchDevice) {
        tiltElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
                const rotateY = ((x - centerX) / centerX) * 10;
                
                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                el.style.transition = 'none';
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
                el.style.transition = 'transform 0.5s ease';
            });
        });
    }

    /* -------------------------
       7. BACKGROUND PARTICLES CANVAS
    ------------------------- */
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    
    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = Math.random() > 0.5 ? 'rgba(255, 255, 255, 0.5)' : 'rgba(219, 39, 119, 0.3)';
            this.type = Math.random() > 0.8 ? 'heart' : 'circle';
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.size > 0.2) this.size -= 0.01;
            
            // Wrap around
            if (this.x > width) this.x = 0;
            if (this.x < 0) this.x = width;
            if (this.y > height) this.y = 0;
            if (this.y < 0) this.y = height;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            
            if (this.type === 'heart' && this.size > 1) {
                // Draw small heart
                const topCurveHeight = this.size * 0.3;
                ctx.moveTo(this.x, this.y + topCurveHeight);
                // top left curve
                ctx.bezierCurveTo(this.x, this.y, 
                                  this.x - this.size / 2, this.y, 
                                  this.x - this.size / 2, this.y + topCurveHeight);
                // bottom left curve
                ctx.bezierCurveTo(this.x - this.size / 2, this.y + (this.size + topCurveHeight) / 2, 
                                  this.x, this.y + (this.size + topCurveHeight) / 1.5, 
                                  this.x, this.y + this.size);
                // bottom right curve
                ctx.bezierCurveTo(this.x, this.y + (this.size + topCurveHeight) / 1.5, 
                                  this.x + this.size / 2, this.y + (this.size + topCurveHeight) / 2, 
                                  this.x + this.size / 2, this.y + topCurveHeight);
                // top right curve
                ctx.bezierCurveTo(this.x + this.size / 2, this.y, 
                                  this.x, this.y, 
                                  this.x, this.y + topCurveHeight);
                ctx.fill();
            } else {
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function initParticles() {
        particles = [];
        const numParticles = Math.floor((width * height) / 10000); // Responsive amount
        for (let i = 0; i < numParticles; i++) {
            particles.push(new Particle());
        }
    }
    initParticles();

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            // Reset dead particles
            if (particles[i].size <= 0.2) {
                particles[i] = new Particle();
                particles[i].y = Math.random() * height; // Spread evenly
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    /* -------------------------
       8. INTERACTIVE BUTTONS
    ------------------------- */
    const dynamicContainer = document.getElementById('dynamic-elements-container');

    document.getElementById('btn-gift').addEventListener('click', (e) => {
        // Gift glow and slight shake
        const btn = e.currentTarget;
        btn.innerHTML = '<i class="fa-solid fa-box-open"></i> Opened!';
        btn.style.boxShadow = '0 0 30px #9333ea';
        
        // Shoot confetti from button position
        const rect = btn.getBoundingClientRect();
        const x = (rect.left + rect.width / 2) / window.innerWidth;
        const y = (rect.top + rect.height / 2) / window.innerHeight;
        
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { x: x, y: y },
            colors: ['#9333ea', '#db2777', '#2563eb']
        });
    });

    document.getElementById('btn-balloons').addEventListener('click', () => {
        // Create floating balloons
        for (let i = 0; i < 15; i++) {
            createBalloon();
        }
    });

    function createBalloon() {
        const balloon = document.createElement('div');
        const colors = ['#ec4899', '#8b5cf6', '#3b82f6', '#f43f5e', '#a855f7'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        balloon.style.position = 'absolute';
        balloon.style.bottom = '-100px';
        balloon.style.left = Math.random() * 100 + 'vw';
        balloon.style.width = '40px';
        balloon.style.height = '50px';
        balloon.style.backgroundColor = color;
        balloon.style.borderRadius = '50% 50% 50% 50% / 40% 40% 60% 60%';
        balloon.style.boxShadow = `inset -10px -10px 15px rgba(0,0,0,0.2)`;
        balloon.style.zIndex = '5000';
        
        // String
        const string = document.createElement('div');
        string.style.position = 'absolute';
        string.style.bottom = '-40px';
        string.style.left = '19px';
        string.style.width = '2px';
        string.style.height = '40px';
        string.style.backgroundColor = 'rgba(255,255,255,0.5)';
        balloon.appendChild(string);
        
        dynamicContainer.appendChild(balloon);
        
        // Animate up
        const duration = Math.random() * 4000 + 4000;
        const animation = balloon.animate([
            { transform: `translateY(0) rotate(${Math.random() * 20 - 10}deg)` },
            { transform: `translateY(-120vh) rotate(${Math.random() * 40 - 20}deg)` }
        ], {
            duration: duration,
            easing: 'ease-in'
        });
        
        animation.onfinish = () => balloon.remove();
    }

    document.getElementById('btn-fireworks').addEventListener('click', () => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10000 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    });

    document.getElementById('btn-candles').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        btn.innerHTML = '<i class="fa-solid fa-wind"></i> Blew out!';
        
        // Simulate blowing out candles with smoke effect (grey confetti drifting)
        confetti({
            particleCount: 40,
            angle: 90,
            spread: 45,
            origin: { x: 0.5, y: 0.6 },
            colors: ['#a3a3a3', '#737373', '#d4d4d4'],
            disableForReducedMotion: true,
            gravity: 0.2,
            scalar: 1.2
        });
    });

    document.getElementById('btn-surprise').addEventListener('click', () => {
        // Heart rain
        const defaults = {
            spread: 360,
            ticks: 100,
            gravity: 0,
            decay: 0.94,
            startVelocity: 30,
            shapes: ['circle'],
            colors: ['FFC0CB', 'FF69B4', 'FF1493', 'C71585']
        };

        function shoot() {
            confetti({
                ...defaults,
                particleCount: 40,
                scalar: 1.2,
                shapes: ['circle']
            });
            confetti({
                ...defaults,
                particleCount: 10,
                scalar: 0.75,
                shapes: ['circle']
            });
        }

        setTimeout(shoot, 0);
        setTimeout(shoot, 100);
        setTimeout(shoot, 200);
    });

    /* -------------------------
       9. LIGHTBOX GALLERY
    ------------------------- */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentImageIndex = 0;
    const images = Array.from(galleryItems).map(item => item.querySelector('img').src);

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        lightboxImg.src = images[currentImageIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent scrolling
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close on overlay click
    document.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);

    lightboxPrev.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentImageIndex];
    });

    lightboxNext.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        lightboxImg.src = images[currentImageIndex];
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightboxPrev.click();
        if (e.key === 'ArrowRight') lightboxNext.click();
    });

    /* -------------------------
       10. MUSIC PLAYER
    ------------------------- */
    const musicBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    const equalizer = document.getElementById('equalizer');
    let isPlaying = false;

    // Pause equalizer initially
    equalizer.classList.add('paused');
    bgMusic.volume = 0.5;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            equalizer.classList.add('paused');
            musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
        } else {
            // Attempt to play (might be blocked by browser policy until interaction, but this IS an interaction)
            bgMusic.play().then(() => {
                equalizer.classList.remove('paused');
                musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            }).catch(e => {
                console.log("Audio play failed:", e);
            });
        }
        isPlaying = !isPlaying;
    });

    /* -------------------------
       11. FINAL SURPRISE (Scroll to bottom)
    ------------------------- */
    let finalTriggered = false;
    
    function triggerFinalSurprise() {
        if (finalTriggered) return;
        finalTriggered = true;
        
        // Huge confetti blast
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10000 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 } 
            }));
        }, 250);
        
        // Release balloons from bottom
        for(let i=0; i<30; i++) {
            setTimeout(createBalloon, i * 100);
        }
    }
});

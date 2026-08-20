/* ==========================================================================
   DIGITAL WEDDING INVITATION - LUXURY WHITE & GOLD MUSLIM EDITION
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. CENTRALIZED WEDDING CONFIGURATION
// Easily replace groom, bride, date, location, address & maps URL
// --------------------------------------------------------------------------
const weddingConfig = {
    groom: "Fama Seck",
    bride: "Ousmane Mane",
    date: "2026-08-29T16:00:00",
    ceremonyTime: "16:00",
    receptionTime: "18:30",
    dinnerTime: "20:00",
    partyTime: "23:00",
    location: "MOSQUEE MAME CHEIKH AHMADOU DIOP",
    address: "Kebemer, Quartier Medina",
    mapsUrl: "https://maps.google.com/?q=MOSQUEE+MAME+CHEIKH+AHMADOU+DIOP+Kebemer"
};

// --------------------------------------------------------------------------
// 2. DOM INITIALIZATION & CONFIG POPULATION
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    populateWeddingData();
    initDoorOpening();
    initParticleCanvases();
    initCountdown();
    initScrollReveal();
    initAudioController();
    initNavigation();
    initCard3DTilt();
    initPhotoLightbox();
});

function populateWeddingData() {
    // Populate Groom & Bride Names
    document.querySelectorAll(".groom-name, .groom").forEach(el => el.textContent = weddingConfig.groom);
    document.querySelectorAll(".bride-name, .bride").forEach(el => el.textContent = weddingConfig.bride);

    // Format display date (e.g., 29 août 2026)
    const weddingDateObj = new Date(weddingConfig.date);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    const formattedDate = weddingDateObj.toLocaleDateString('fr-FR', options);

    const displayDateEl = document.getElementById("display-date");
    if (displayDateEl) displayDateEl.textContent = formattedDate;

    const finalDisplayDateEl = document.getElementById("final-display-date");
    if (finalDisplayDateEl) finalDisplayDateEl.textContent = formattedDate;

    const heroDateEl = document.querySelector(".hero-date-text");
    if (heroDateEl) heroDateEl.textContent = `Samedi ${formattedDate}`;

    const heroVenueEl = document.querySelector(".hero-venue-text");
    if (heroVenueEl) heroVenueEl.textContent = `${weddingConfig.location}, Kebemer`;

    // Ceremony & Event times
    const displayCeremonyTimeEl = document.getElementById("display-ceremony-time");
    if (displayCeremonyTimeEl) displayCeremonyTimeEl.textContent = weddingConfig.ceremonyTime;

    const progCeremony = document.getElementById("prog-time-ceremony");
    if (progCeremony) progCeremony.textContent = weddingConfig.ceremonyTime;

    const progReception = document.getElementById("prog-time-reception");
    if (progReception) progReception.textContent = weddingConfig.receptionTime;

    const progDinner = document.getElementById("prog-time-dinner");
    if (progDinner) progDinner.textContent = weddingConfig.dinnerTime;

    const progParty = document.getElementById("prog-time-party");
    if (progParty) progParty.textContent = weddingConfig.partyTime;

    // Location & Address
    const displayLocationEl = document.getElementById("display-location");
    if (displayLocationEl) displayLocationEl.textContent = weddingConfig.location;

    const venueTitleEl = document.getElementById("venue-title-name");
    if (venueTitleEl) venueTitleEl.textContent = weddingConfig.location;

    const mapOverlayEl = document.querySelector(".map-card-overlay span");
    if (mapOverlayEl) mapOverlayEl.textContent = weddingConfig.location;

    const displayAddressEl = document.getElementById("display-address");
    if (displayAddressEl) displayAddressEl.textContent = weddingConfig.address;

    const venueAddressEl = document.getElementById("venue-full-address");
    if (venueAddressEl) venueAddressEl.textContent = weddingConfig.address;

    const venueMapsBtn = document.getElementById("venue-maps-btn");
    if (venueMapsBtn) venueMapsBtn.href = weddingConfig.mapsUrl;
}

// --------------------------------------------------------------------------
// 3. 3D DOOR OPENING & FLORAL EXPLOSION LOGIC
// --------------------------------------------------------------------------
let isDoorOpen = false;
let doorParticleSystem = null;

function initDoorOpening() {
    const doorScreen = document.getElementById("door-screen");
    const doorTrigger = document.getElementById("door-trigger");
    const mainContent = document.getElementById("main-content");
    const sideNav = document.querySelector(".side-nav");

    if (!doorScreen || !doorTrigger) return;

    const handleDoorOpen = (e) => {
        if (isDoorOpen) return;
        isDoorOpen = true;

        // Calculate click/touch position or default to door center
        let clickX = window.innerWidth / 2;
        let clickY = window.innerHeight / 2;
        if (e && e.clientX && e.clientY) {
            clickX = e.clientX;
            clickY = e.clientY;
        } else if (doorTrigger) {
            const rect = doorTrigger.getBoundingClientRect();
            clickX = rect.left + rect.width / 2;
            clickY = rect.top + rect.height / 2;
        }

        // Trigger stunning radial explosion of flower petals & gold stars
        if (doorParticleSystem && typeof doorParticleSystem.triggerExplosion === "function") {
            doorParticleSystem.triggerExplosion(clickX, clickY);
        }

        // Add 3D opening animation class
        doorScreen.classList.add("opening");

        // Attempt background music auto-start on user interaction
        toggleAudio(true);

        // Wait for 3D doors to open, then reveal main content smoothly
        setTimeout(() => {
            doorScreen.classList.add("fade-out");
            mainContent.classList.remove("hidden-initially");
            mainContent.classList.add("revealed");
            if (sideNav) sideNav.classList.add("visible");
        }, 1800);

        // Completely remove door screen from DOM tree after fade out
        setTimeout(() => {
            doorScreen.style.display = "none";
        }, 3400);
    };

    doorTrigger.addEventListener("click", handleDoorOpen);
    doorTrigger.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleDoorOpen(e);
        }
    });

    // INTERACTIVE PETAL TRAIL & 3D PARALLAX TILT ON MOUSE MOVE
    const doorContainer = document.getElementById("door-3d-container");
    const addTrailPetal = (x, y) => {
        if (!isDoorOpen && doorParticleSystem && typeof doorParticleSystem.addInteractivePetal === "function") {
            doorParticleSystem.addInteractivePetal(x, y);
        }
    };

    let lastTrailTime = 0;
    doorScreen.addEventListener("mousemove", (e) => {
        if (!isDoorOpen && doorContainer) {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const rotateX = ((e.clientY - height / 2) / (height / 2)) * -12;
            const rotateY = ((e.clientX - width / 2) / (width / 2)) * 14;
            doorContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }

        const now = Date.now();
        if (now - lastTrailTime > 60) {
            addTrailPetal(e.clientX, e.clientY);
            lastTrailTime = now;
        }
    });

    doorScreen.addEventListener("mouseleave", () => {
        if (!isDoorOpen && doorContainer) {
            doorContainer.style.transform = `rotateX(0deg) rotateY(0deg)`;
        }
    });

    doorScreen.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) {
            const now = Date.now();
            if (now - lastTrailTime > 60) {
                addTrailPetal(e.touches[0].clientX, e.touches[0].clientY);
                lastTrailTime = now;
            }
        }
    }, { passive: true });
}

// --------------------------------------------------------------------------
// 4. LUXURY FLORAL PETALS & GOLD PARTICLES CANVAS SYSTEM
// --------------------------------------------------------------------------
function initParticleCanvases() {
    doorParticleSystem = createFloralParticleSystem("door-particles-canvas", 40, 25);
    createFloralParticleSystem("bg-particles-canvas", 45, 30);
}

function createFloralParticleSystem(canvasId, petalCount, sparkleCount) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;

    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    // ROSE PETAL CLASS
    class Petal {
        constructor(isBurst = false, burstX = 0, burstY = 0) {
            this.isBurst = isBurst;
            this.reset(burstX, burstY);
        }

        reset(burstX = 0, burstY = 0) {
            if (this.isBurst) {
                this.x = burstX;
                this.y = burstY;
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 8 + 3;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed;
                this.alpha = 1.0;
                this.fade = Math.random() * 0.015 + 0.008;
                this.size = Math.random() * 14 + 10;
            } else {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = Math.random() * 1.2 - 0.6;
                this.vy = Math.random() * 0.8 + 0.4; // Falling gently down
                this.alpha = Math.random() * 0.7 + 0.3;
                this.fade = 0;
                this.size = Math.random() * 12 + 8;
            }

            this.rotation = Math.random() * Math.PI * 2;
            this.rotSpeed = (Math.random() - 0.5) * 0.04;
            this.oscillationSpeed = Math.random() * 0.03 + 0.01;
            this.oscillationPhase = Math.random() * Math.PI * 2;

            // Colors: Pure White Rose, Cream Gold, Royal Gold Tint
            const palette = ["#FFFFFF", "#FFFDF5", "#FDF6E2", "#F7E79B", "#E6C875"];
            this.color = palette[Math.floor(Math.random() * palette.length)];
            this.edgeColor = "#D4AF37";
        }

        update() {
            this.oscillationPhase += this.oscillationSpeed;
            this.x += this.vx + Math.sin(this.oscillationPhase) * 0.6;
            this.y += this.vy;
            this.rotation += this.rotSpeed;

            if (this.isBurst) {
                this.vx *= 0.96;
                this.vy *= 0.96;
                this.vy += 0.1; // Gentle gravity
                this.alpha -= this.fade;
            } else {
                if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
                    this.reset();
                    this.y = -20;
                    this.x = Math.random() * width;
                }
            }
        }

        draw() {
            if (this.alpha <= 0) return;
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.globalAlpha = Math.max(0, this.alpha);

            // Draw organic rose petal shape
            ctx.beginPath();
            ctx.moveTo(0, -this.size);
            ctx.bezierCurveTo(this.size * 0.75, -this.size * 0.5, this.size * 0.8, this.size * 0.6, 0, this.size);
            ctx.bezierCurveTo(-this.size * 0.8, this.size * 0.6, -this.size * 0.75, -this.size * 0.5, 0, -this.size);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 8;
            ctx.shadowColor = "rgba(212, 175, 55, 0.4)";
            ctx.fill();

            // Petal Vein & Golden Rim Highlight
            ctx.strokeStyle = this.edgeColor;
            ctx.lineWidth = 0.6;
            ctx.stroke();

            ctx.restore();
        }
    }

    // GOLD SPARKLE DOT CLASS
    class Sparkle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.radius = Math.random() * 2.2 + 0.8;
            this.vy = -(Math.random() * 0.4 + 0.1);
            this.vx = Math.random() * 0.4 - 0.2;
            this.alpha = Math.random() * 0.8 + 0.2;
            this.fade = Math.random() * 0.006 + 0.002;
            this.color = Math.random() > 0.4 ? "#D4AF37" : "#FFFFFF";
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.alpha -= this.fade;
            if (this.alpha <= 0 || this.y < 0) {
                this.reset();
                this.y = height + 10;
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.alpha);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#D4AF37";
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    const petals = Array.from({ length: petalCount }, () => new Petal(false));
    const sparkles = Array.from({ length: sparkleCount }, () => new Sparkle());
    let burstPetals = [];

    function animate() {
        ctx.clearRect(0, 0, width, height);

        sparkles.forEach(s => {
            s.update();
            s.draw();
        });

        petals.forEach(p => {
            p.update();
            p.draw();
        });

        burstPetals.forEach((p, idx) => {
            p.update();
            p.draw();
            if (p.alpha <= 0) {
                burstPetals.splice(idx, 1);
            }
        });

        requestAnimationFrame(animate);
    }

    animate();

    return {
        triggerExplosion: (x, y) => {
            for (let i = 0; i < 50; i++) {
                burstPetals.push(new Petal(true, x, y));
            }
        },
        addInteractivePetal: (x, y) => {
            const p = new Petal(true, x, y);
            p.vx = (Math.random() - 0.5) * 3;
            p.vy = (Math.random() - 0.5) * 3 - 1;
            p.size = Math.random() * 8 + 6;
            p.fade = 0.02;
            burstPetals.push(p);
        }
    };
}

function createParticleSystem(canvasId, particleCount) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.radius = Math.random() * 2.5 + 0.8;
            this.vy = -(Math.random() * 0.45 + 0.1);
            this.vx = Math.random() * 0.3 - 0.15;
            this.alpha = Math.random() * 0.8 + 0.2;
            this.fade = Math.random() * 0.005 + 0.002;
            const rand = Math.random();
            if (rand > 0.6) {
                this.color = "#D4AF37";
            } else if (rand > 0.3) {
                this.color = "#B8860B";
            } else {
                this.color = "#FFFFFF";
            }
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.alpha -= this.fade;

            if (this.alpha <= 0 || this.y < 0) {
                this.reset();
                this.y = height + 10;
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.alpha);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#D4AF37";
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    const particles = Array.from({ length: particleCount }, () => new Particle());

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();
}

// --------------------------------------------------------------------------
// 5. REAL-TIME COUNTDOWN TIMER
// --------------------------------------------------------------------------
function initCountdown() {
    const daysEl = document.getElementById("count-days");
    const hoursEl = document.getElementById("count-hours");
    const minsEl = document.getElementById("count-minutes");
    const secsEl = document.getElementById("count-seconds");
    const container = document.getElementById("countdown-container");
    const finishedMsg = document.getElementById("countdown-finished-msg");

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const targetDate = new Date(weddingConfig.date).getTime();

    function updateTimer() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {
            if (container) container.classList.add("hidden");
            if (finishedMsg) finishedMsg.classList.remove("hidden");
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, "0");
        hoursEl.textContent = String(hours).padStart(2, "0");
        minsEl.textContent = String(minutes).padStart(2, "0");
        secsEl.textContent = String(seconds).padStart(2, "0");
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// --------------------------------------------------------------------------
// 6. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// --------------------------------------------------------------------------
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".scroll-reveal");

    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

// --------------------------------------------------------------------------
// 7. AUDIO CONTROLLER & SYNTHESIZER FALLBACK
// --------------------------------------------------------------------------
let audioContext = null;
let synthOscillators = [];
let isAudioPlaying = false;
let isSynthActive = false;

function initAudioController() {
    const musicBtn = document.getElementById("music-toggle");
    if (!musicBtn) return;

    musicBtn.addEventListener("click", () => {
        toggleAudio();
    });
}

function toggleAudio(forcePlay = false) {
    const musicBtn = document.getElementById("music-toggle");
    const bgAudio = document.getElementById("bg-music");

    if (forcePlay && isAudioPlaying) return;

    if (isAudioPlaying && !forcePlay) {
        if (bgAudio && !bgAudio.paused) bgAudio.pause();
        stopSynthPad();
        isAudioPlaying = false;
        if (musicBtn) musicBtn.classList.remove("playing");
    } else {
        let playPromise = null;
        if (bgAudio) {
            playPromise = bgAudio.play();
        }

        if (playPromise !== null) {
            playPromise.then(() => {
                isAudioPlaying = true;
                if (musicBtn) musicBtn.classList.add("playing");
            }).catch(() => {
                startSynthPad();
                isAudioPlaying = true;
                if (musicBtn) musicBtn.classList.add("playing");
            });
        } else {
            startSynthPad();
            isAudioPlaying = true;
            if (musicBtn) musicBtn.classList.add("playing");
        }
    }
}

// Romantic Web Audio Synthesizer (Fallback when music.mp3 is absent or silent)
function startSynthPad() {
    if (isSynthActive) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioContext = new AudioCtx();

        // Romantic F major7 ambient chords (F3, A3, C4, E4)
        const freqs = [174.61, 220.00, 261.63, 329.63];
        const masterGain = audioContext.createGain();
        masterGain.gain.setValueAtTime(0.08, audioContext.currentTime);
        masterGain.connect(audioContext.destination);

        synthOscillators = freqs.map(freq => {
            const osc = audioContext.createOscillator();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, audioContext.currentTime);
            osc.connect(masterGain);
            osc.start();
            return osc;
        });

        isSynthActive = true;
    } catch (e) {
        console.log("Audio Context Synth error:", e);
    }
}

function stopSynthPad() {
    if (!isSynthActive) return;
    synthOscillators.forEach(osc => {
        try { osc.stop(); } catch (e) {}
    });
    synthOscillators = [];
    if (audioContext) {
        try { audioContext.close(); } catch (e) {}
    }
    isSynthActive = false;
}

// --------------------------------------------------------------------------
// 8. MINIMALIST SIDE NAVIGATION SYNCING
// --------------------------------------------------------------------------
function initNavigation() {
    const navDots = document.querySelectorAll(".nav-dot");
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navDots.forEach(dot => {
            dot.classList.remove("active");
            if (dot.getAttribute("href") === `#${current}`) {
                dot.classList.add("active");
            }
        });
    });
}

// --------------------------------------------------------------------------
// 9. 3D CARD PARALLAX TILT EFFECT
// --------------------------------------------------------------------------
function initCard3DTilt() {
    const cards = document.querySelectorAll(".glass-card");
    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)`;
        });
    });
}

// --------------------------------------------------------------------------
// 10. PHOTO LIGHTBOX MODAL CONTROLLER
// --------------------------------------------------------------------------
function initPhotoLightbox() {
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closePhotoLightbox();
        }
    });
}

function openPhotoLightbox(imgSrc, captionText) {
    const lightbox = document.getElementById("photo-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");

    if (!lightbox || !lightboxImg || !lightboxCaption) return;

    lightboxImg.src = imgSrc;
    lightboxImg.alt = captionText || "Photo grand format";
    lightboxCaption.textContent = captionText || "";

    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closePhotoLightbox() {
    const lightbox = document.getElementById("photo-lightbox");
    if (!lightbox) return;

    lightbox.classList.add("hidden");
    document.body.style.overflow = "auto";
}


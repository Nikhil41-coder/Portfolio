// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS with a slower, more epic feel
    AOS.init({
        duration: 1400,
        easing: 'ease-out-quart',
        once: false, // Let elements re-animate on scroll-up for continuous magic
        mirror: true,
        offset: 80
    });

    // 2. God-Tier Custom Cursor (desktop pointer devices only)
    const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (isFinePointer) {
        const cursorDot = document.getElementById("cursor-dot");
        const cursorRing = document.getElementById("cursor-ring");

        if (cursorDot && cursorRing) {
            // Smooth trailing for the ring
            let mouseX = 0, mouseY = 0;
            let ringX = 0, ringY = 0;

            window.addEventListener("mousemove", (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;

                // Instant update for the glowing dot
                cursorDot.style.left = `${mouseX}px`;
                cursorDot.style.top = `${mouseY}px`;
            });

            // Animation loop for smooth ring interpolation
            function animateCursor() {
                const dx = mouseX - ringX;
                const dy = mouseY - ringY;

                ringX += dx * 0.15; // The lower the fraction, the smoother/slower the trail
                ringY += dy * 0.15;

                cursorRing.style.left = `${ringX}px`;
                cursorRing.style.top = `${ringY}px`;

                requestAnimationFrame(animateCursor);
            }
            animateCursor();

            // Hover states for interactive elements
            const interactiveElements = document.querySelectorAll("a, button, .group, .cursor-hover, .interactive");
            interactiveElements.forEach(el => {
                el.addEventListener("mouseenter", () => {
                    document.body.classList.add("cursor-hovering");
                });
                el.addEventListener("mouseleave", () => {
                    document.body.classList.remove("cursor-hovering");
                });
            });
        }
    }

    // 3. Cinematic Particles (Golden Embers crossing the screen)
    tsParticles.load("tsparticles", {
        background: { color: "transparent" },
        particles: {
            color: { value: ["#D4AF37", "#FFD700", "#FF4500"] },
            number: { value: 70 },
            size: { value: { min: 1, max: 3 } },
            move: { 
                enable: true,
                speed: 0.8, 
                direction: "none",
                random: true,
                straight: false,
                outModes: "out" 
            },
            opacity: { 
                value: { min: 0.1, max: 0.9 }, 
                animation: { enable: true, speed: 1.5, minimumValue: 0.1 } 
            },
            links: {
                enable: true,
                distance: 120,
                color: "#D4AF37",
                opacity: 0.1,
                width: 1
            }
        },
        interactivity: {
            events: {
                onHover: {
                    enable: true,
                    mode: "grab" // Particles connect to cursor
                }
            },
            modes: {
                grab: { distance: 140, links: { opacity: 0.3 } }
            }
        }
    });

    // 4. Parallax Hero Image effect
    const heroImage = document.querySelector('.hero-parallax');
    if(heroImage) {
        window.addEventListener('scroll', () => {
            const scroll = window.pageYOffset;
            heroImage.style.transform = `translateY(${scroll * 0.4}px) scale(1.1)`;
        });
    }

    // 5. Audio Easter Egg (Optional, can be triggered by clicking the Transponder Snail text)
    const dendenmushiBtn = document.getElementById('play-snail');
    if(dendenmushiBtn) {
        // We'll create a synthetic "puru puru" sound using Web Audio API for an instant easter egg without needing an audio file
        dendenmushiBtn.addEventListener('click', (e) => {
            e.preventDefault();
            playPuruPuru();
        });
    }
});

// A quick helper to generate a Den Den Mushi ringing sound synthetically
function playPuruPuru() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const playBeep = (freq, time, duration) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        osc.type = "sine";
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.1, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
        osc.stop(time + duration);
    };

    const now = ctx.currentTime;
    // Puru... Puru... Puru...
    for(let i=0; i<3; i++) {
        playBeep(800, now + (i * 0.8), 0.2);
        playBeep(850, now + (i * 0.8) + 0.2, 0.2);
    }
}

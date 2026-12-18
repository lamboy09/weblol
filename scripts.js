// JavaScript Document

// Portfolio data for carousel

        // Respect users who prefer reduced motion (used for smooth scrolling)
        const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Featured Photos: one entry per photograph in images/Featured/.
        // Titles come from each file's own name: the leading "featured"
        // marker, trailing duplicate numbering such as (1) / (2) / (12)
        // and accidental repeated letters (arttttt, classsss 6) are
        // normalised in the displayed title only — the original image
        // files and folder structure are left untouched.
        const portfolioData = [
            {
                id: 1,
                title: 'CLASS 10',
                image: 'images/Featured/FEATURED%20class%2010%20(2).jpeg',
                tech: []
            },
            {
                id: 2,
                title: 'ART',
                image: 'images/Featured/Featured%20ART%20(3).jpg',
                tech: []
            },
            {
                id: 3,
                title: 'ART',
                image: 'images/Featured/featured%20ART%20(2).jpg',
                tech: []
            },
            {
                id: 4,
                title: 'IT',
                image: 'images/Featured/featured%20IT.jpg',
                tech: []
            },
            {
                id: 5,
                title: 'ART',
                image: 'images/Featured/featured%20art.jpg',
                tech: []
            },
            {
                id: 6,
                title: 'ART',
                image: 'images/Featured/featured%20arttttt.jpg',
                tech: []
            },
            {
                id: 7,
                title: 'CLASS 10',
                image: 'images/Featured/featured%20class%2010.jpeg',
                tech: []
            },
            {
                id: 8,
                title: 'CLASS 6',
                image: 'images/Featured/featured%20class%206%20(2).jpg',
                tech: []
            },
            {
                id: 9,
                title: 'CLASS 6',
                image: 'images/Featured/featured%20class%206.jpg',
                tech: []
            },
            {
                id: 10,
                title: 'CLASS 9',
                image: 'images/Featured/featured%20class%209.jpg',
                tech: []
            },
            {
                id: 11,
                title: 'CLASS 6',
                image: 'images/Featured/featured%20classsss%206.jpg',
                tech: []
            },
            {
                id: 12,
                title: 'ENGLISH',
                image: 'images/Featured/featured%20english.jpg',
                tech: []
            },
            {
                id: 13,
                title: 'SOCIAL',
                image: 'images/Featured/featured%20social.jpg',
                tech: []
            },
            {
                id: 14,
                title: 'ART',
                image: 'images/Featured/artt.jpg',
                tech: []
            },
            {
                id: 15,
                title: 'CLASS 3',
                image: 'images/Featured/featured%20class%206%20(3).jpg',
                tech: []
            }
        ];

        // Grid and carousel tiles load a small WebP copy of each local photo
        // from images/thumbs/<folder>/<original file name>.webp (same relative
        // path, .webp appended). The full-resolution original is reserved for
        // the full-screen viewer, where zooming needs the detail.
        function thumbFor(src) {
            if (!src || /^https?:/i.test(src) || src.indexOf('images/thumbs/') === 0) return src;
            if (src.indexOf('images/') !== 0) return src;
            return 'images/thumbs/' + src.slice(7) + '.webp';
        }

        // Scroll to section function
        function scrollToSection(sectionId) {
            if (window.KD_NAV) {
                window.KD_NAV.navigateSection(sectionId);
                return;
            }
            const section = document.getElementById(sectionId);
            const header = document.getElementById('header');
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = section ? section.offsetTop - headerHeight : 0;
            window.scrollTo({
                top: Math.max(0, targetPosition),
                behavior: REDUCED_MOTION ? 'auto' : 'smooth'
            });
        }

        // Small global bridges to the in-app history controller at the end of
        // this file. They exist before it boots so early handlers can call them.
        function kdNavigateToSection(sectionId) {
            if (window.KD_NAV) {
                window.KD_NAV.navigateSection(sectionId);
                return;
            }
            scrollToSection(sectionId);
        }

        function kdOnClassSelected(key, previousKey, changed) {
            if (window.KD_NAV) {
                window.KD_NAV.onClassSelected(key, previousKey, changed);
            }
        }

        // Initialize particles for philosophy section
        function initParticles() {
            const particlesContainer = document.getElementById('particles');
            // Phones get fewer floating dots so the looping animation stays light
            const particleCount = window.matchMedia('(max-width: 768px)').matches ? 7 : 15;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                // Random horizontal position
                particle.style.left = Math.random() * 100 + '%';
                
                // Start particles at random vertical positions throughout the section
                particle.style.top = Math.random() * 100 + '%';
                
                // Random animation delay for natural movement
                particle.style.animationDelay = Math.random() * 20 + 's';
                
                // Random animation duration for variety
                particle.style.animationDuration = (18 + Math.random() * 8) + 's';
                
                particlesContainer.appendChild(particle);
            }
        }

        // Initialize carousel
        let currentIndex = 0;
        // Set for one gesture after a real swipe so the trailing synthetic
        // click cannot also open the featured viewer.
        let carouselSwipeSuppressedClick = false;

        // Featured photographs reuse the EXACT same shared viewer as the
        // Classes galleries and IT (no second viewer is ever created); the
        // correct photograph is opened by its carousel index, not by title.
        function openFeaturedViewer(index) {
            const viewerItems = portfolioData.map(data => ({
                src: data.image,
                subject: data.title
            }));
            openImageViewer(viewerItems, index, { source: 'featured' });
        }
        const carousel = document.getElementById('carousel');

        function createCarouselItem(data, index) {
            const item = document.createElement('div');
            item.className = 'carousel-item';
            item.dataset.index = index;
            
            item.innerHTML = `
                <div class="card">
                    <div class="card-number">${String(data.id).padStart(2, '0')}</div>
                    <div class="card-image">
                        <img data-src="${thumbFor(data.image)}" data-orig="${data.image}" alt="${data.title}" decoding="async" draggable="false">
                    </div>
                    <h3 class="card-title">${data.title}</h3>
                    <button class="card-cta" onclick="scrollToSection('classes')">Explore</button>
                </div>
            `;

            // Clicking/tapping the photograph itself expands it in the shared
            // viewer; the Explore button keeps its own behaviour untouched.
            const cardImage = item.querySelector('.card-image');
            cardImage.style.cursor = 'zoom-in';
            cardImage.addEventListener('click', () => {
                if (carouselSwipeSuppressedClick) {
                    carouselSwipeSuppressedClick = false;
                    return;
                }
                openFeaturedViewer(index);
            });
            
            return item;
        }

        // Only the slides near the front of the ring fetch their photograph;
        // the rest stay empty until the carousel carries them closer. Keeps the
        // initial mobile download to a few small thumbnails instead of every
        // full-size featured photo at once.
        function loadCarouselImage(item) {
            const img = item.querySelector('img');
            if (!img || !img.dataset.src) return;
            const src = img.dataset.src;
            delete img.dataset.src;
            img.addEventListener('error', function () {
                const orig = img.dataset.orig;
                if (orig && img.getAttribute('src') !== orig) img.src = orig;
            }, { once: true });
            img.src = src;
        }

        function initCarousel() {
            // Create carousel items
            portfolioData.forEach((data, index) => {
                const item = createCarouselItem(data, index);
                carousel.appendChild(item);
            });
            
            updateCarousel();
        }

        function updateCarousel() {
            const items = document.querySelectorAll('.carousel-item');
            const totalItems = items.length;
            const isMobile = window.innerWidth <= 768;
            const isTablet = window.innerWidth <= 1024;
            const isCompact = window.innerWidth <= 380;
            
            items.forEach((item, index) => {
                // Calculate relative position
                let offset = index - currentIndex;
                
                // Wrap around for continuous rotation
                if (offset > totalItems / 2) {
                    offset -= totalItems;
                } else if (offset < -totalItems / 2) {
                    offset += totalItems;
                }
                
                const absOffset = Math.abs(offset);
                const sign = offset < 0 ? -1 : 1;

                // Photographs already on screen (or one step behind) load now;
                // the far side of the ring stays deferred until it rotates in.
                if (absOffset <= 3) loadCarouselImage(item);
                
                // Reset transform
                item.style.transform = '';
                item.style.opacity = '';
                item.style.zIndex = '';
                item.style.transition = REDUCED_MOTION ? 'none' : 'all 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)';
                
                // Adjust spacing based on screen size
                let spacing1 = 400;
                let spacing2 = 600;
                let spacing3 = 750;

                if (isCompact) {
                    spacing1 = 240;   // small phones: tighter ring
                    spacing2 = 360;
                    spacing3 = 460;
                } else if (isMobile) {
                    spacing1 = 280;  // Was 400, now 100px closer
                    spacing2 = 420;  // Was 600, now 180px closer
                    spacing3 = 550;  // Was 750, now 200px closer
                } else if (isTablet) {
                    spacing1 = 340;
                    spacing2 = 520;
                    spacing3 = 650;
                }
                
                if (absOffset === 0) {
                    // Center item
                    item.style.transform = 'translate(-50%, -50%) translateZ(0) scale(1)';
                    item.style.opacity = '1';
                    item.style.zIndex = '10';
                } else if (absOffset === 1) {
                    // Side items
                    const translateX = sign * spacing1;
                    const rotation = isMobile ? 25 : 30;
                    const scale = isMobile ? 0.88 : 0.85;
                    item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(-200px) rotateY(${-sign * rotation}deg) scale(${scale})`;
                    item.style.opacity = '0.8';
                    item.style.zIndex = '5';
                } else if (absOffset === 2) {
                    // Further side items
                    const translateX = sign * spacing2;
                    const rotation = isMobile ? 35 : 40;
                    const scale = isMobile ? 0.75 : 0.7;
                    item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(-350px) rotateY(${-sign * rotation}deg) scale(${scale})`;
                    item.style.opacity = '0.5';
                    item.style.zIndex = '3';
                } else if (absOffset === 3) {
                    // Even further items
                    const translateX = sign * spacing3;
                    const rotation = isMobile ? 40 : 45;
                    const scale = isMobile ? 0.65 : 0.6;
                    item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(-450px) rotateY(${-sign * rotation}deg) scale(${scale})`;
                    item.style.opacity = '0.3';
                    item.style.zIndex = '2';
                } else {
                    // Hidden items (behind)
                    item.style.transform = 'translate(-50%, -50%) translateZ(-500px) scale(0.5)';
                    item.style.opacity = '0';
                    item.style.zIndex = '1';
                }
            });
        }

        // ---- Reliable navigation: one timer, never double advancement ----
        //
        // The auto-rotation interval and a Next/Previous click can fire within
        // milliseconds of each other (clicking Next right at the ~3.5s
        // transition). Without coordination both would increment the index and
        // the carousel would appear to skip two photographs. Every step below
        // keeps each perceived navigation action to exactly ONE index change:
        //
        // * startAutoRotate() always clears the previous interval first, so at
        //   most one automatic timer is ever active.
        // * Every manual navigation restarts the timer immediately, anchoring
        //   the next automatic tick to the click, so a tick can never fire on
        //   the heels of a click and add a second step.
        // * A manual click that lands just AFTER an automatic advance is
        //   coalesced into that advance (it is the same transition the user
        //   already saw start) instead of stepping a second time. Rapid manual
        //   clicking is never coalesced — only an automatic tick counts.
        // * All index mutation goes through stepCarousel(): exactly one step,
        //   exactly one updateCarousel() render per navigation.
        // * A transition lock covers the running navigation: while the CSS
        //   transition of the current step is in flight, further navigation
        //   (buttons, swipes, indicators, keys, auto ticks) is ignored. This
        //   prevents overlapping transforms that would overlap images or break
        //   the layout. The lock uses the REAL transition state, not a fixed
        //   timeout: it releases on the centre item's transitionend (with a
        //   safety backstop just above the known transition duration), so
        //   controls come back the moment the step has settled.

        function stepCarousel(offset) {
            currentIndex = (currentIndex + offset + portfolioData.length) % portfolioData.length;
            updateCarousel();
            preloadNeighbours();
        }

        // Automatic and manual transitions within this window of each other
        // describe the same click, not two separate navigation actions.
        const COALESCE_WINDOW_MS = 600;
        const CAROUSEL_TRANSITION_MS = 800;  // keep in sync with .carousel-item's CSS
        let lastAutoAdvanceAt = -Infinity; // last automatically-driven advance
        let lastManualAdvanceAt = 0;      // last user-initiated advance
        let carouselLocked = false;       // a transition is genuinely in flight
        let lockBackstopTimeout = null;

        function recentAutoAdvance() {
            return lastAutoAdvanceAt > lastManualAdvanceAt &&
                (performance.now() - lastAutoAdvanceAt) < COALESCE_WINDOW_MS;
        }

        function recentManualAdvance() {
            return (performance.now() - lastManualAdvanceAt) < COALESCE_WINDOW_MS;
        }

        // Warm the browser cache for the photographs the user is most likely
        // to need next, so future steps render instantly without flashes.
        const preloadedSources = new Set();
        function preloadNeighbours() {
            const count = portfolioData.length;
            [-1, 1].forEach(offset => {
                const item = portfolioData[(currentIndex + offset + count) % count];
                if (item) {
                    const src = thumbFor(item.image);
                    if (preloadedSources.has(src)) return;
                    preloadedSources.add(src);
                    const img = new Image();
                    img.decoding = 'async';
                    img.src = src;
                }
            });
        }

        // Release the lock based on the real transition: listen for the centre
        // item's transitionend, with a short backstop above the known duration
        // only in case no event ever fires (e.g. animations unsupported).
        function beginCarouselTransition() {
            carouselLocked = true;
            if (REDUCED_MOTION) {
                // No CSS transition runs, so there is nothing to wait for.
                carouselLocked = false;
                return;
            }
            clearTimeout(lockBackstopTimeout);
            const centre = [...document.querySelectorAll('.carousel-item')]
                .find(item => item.style.zIndex === '10');
            if (!centre) { carouselLocked = false; return; }
            const settle = () => {
                centre.removeEventListener('transitionend', settle);
                clearTimeout(lockBackstopTimeout);
                carouselLocked = false;
            };
            centre.addEventListener('transitionend', settle, { once: true });
            lockBackstopTimeout = setTimeout(settle, CAROUSEL_TRANSITION_MS + 150);
        }

        function nextSlide(userInitiated) {
            if (userInitiated) {
                if (recentAutoAdvance()) {
                    // The automatic transition was this click's change.
                    lastManualAdvanceAt = performance.now();
                    startAutoRotate(); // re-anchor the next tick to the click
                    return;
                }
                if (carouselLocked) return; // a transition is in flight
                lastManualAdvanceAt = performance.now();
                stepCarousel(1);
                beginCarouselTransition();
                startAutoRotate();
            } else {
                // Automatic tick: a legitimate timer can only fire 3.5s after
                // the last restart, so any tick landing soon after a manual
                // navigation is a stray/leftover one — drop it entirely.
                if (recentManualAdvance()) return;
                if (carouselLocked) return; // never collide with a transition
                lastAutoAdvanceAt = performance.now();
                stepCarousel(1);
                beginCarouselTransition();
            }
        }

        function prevSlide(userInitiated) {
            if (userInitiated) {
                if (recentAutoAdvance()) {
                    lastManualAdvanceAt = performance.now();
                    startAutoRotate();
                    return;
                }
                if (carouselLocked) return;
                lastManualAdvanceAt = performance.now();
                stepCarousel(-1);
                beginCarouselTransition();
                startAutoRotate();
            } else {
                if (recentManualAdvance()) return;
                if (carouselLocked) return;
                lastAutoAdvanceAt = performance.now();
                stepCarousel(-1);
                beginCarouselTransition();
            }
        }

        function goToSlide(index) {
            // Indicator jumps are user navigation too: count them manually and
            // re-anchor the automatic timer so no tick fires near the jump.
            if (carouselLocked || index === currentIndex) return;
            lastManualAdvanceAt = performance.now();
            currentIndex = index;
            updateCarousel();
            preloadNeighbours();
            beginCarouselTransition();
            startAutoRotate();
        }

        // Event listeners
        document.getElementById('nextBtn').addEventListener('click', () => nextSlide(true));
        document.getElementById('prevBtn').addEventListener('click', () => prevSlide(true));

        // Keyboard navigation (treated as manual so arrows respect the
        // transition lock and never race the automatic timer)
        document.addEventListener('keydown', (e) => {
            if (viewerState && viewerState.open) return; // image viewer owns keys while open
            if (e.key === 'ArrowLeft') prevSlide(true);
            if (e.key === 'ArrowRight') nextSlide(true);
        });

        // Update carousel on window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                updateCarousel();
            }, 250);
        });

        // Initialize on load
        initCarousel();
        initParticles();

        // Pause the decorative loops inside the About/Credits section while it
        // is off screen (particles, prism sweep, animated headline gradient).
        (function initAboutAnimationPause() {
            const aboutSection = document.getElementById('about');
            if (!aboutSection || !('IntersectionObserver' in window)) return;
            const aboutObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    aboutSection.classList.toggle('anim-paused', !entry.isIntersecting);
                });
            }, { rootMargin: '80px 0px' });
            aboutObserver.observe(aboutSection);
        })();

        // Continuous auto-rotation of the featured carousel (infinite loop).
        // The interval is always cleared before being replaced, so only ONE
        // automatic timer can ever be active.
        const AUTO_ROTATE_MS = 3500; // automatic advance roughly every 3.5s

        // The carousel only rotates while it is actually on screen and the
        // viewer is closed, so no timer keeps working behind the visitor's back.
        let autoRotateTimer = null;
        let carouselInView = true;

        function startAutoRotate() {
            if (autoRotateTimer !== null) clearInterval(autoRotateTimer);
            autoRotateTimer = null;
            if (!carouselInView || document.hidden || document.body.classList.contains('viewer-open')) return;
            autoRotateTimer = setInterval(() => nextSlide(false), AUTO_ROTATE_MS);
        }

        function stopAutoRotate() {
            if (autoRotateTimer !== null) {
                clearInterval(autoRotateTimer);
                autoRotateTimer = null;
            }
        }

        startAutoRotate();

        // Stop the rotation the moment the hero scrolls out of view and restart
        // it when the visitor returns (only one timer ever exists).
        if ('IntersectionObserver' in window) {
            const heroSection = document.querySelector('.hero');
            if (heroSection) {
                const heroObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        carouselInView = entry.isIntersecting;
                        if (carouselInView) {
                            startAutoRotate();
                        } else {
                            stopAutoRotate();
                        }
                    });
                }, { threshold: 0.02 });
                heroObserver.observe(heroSection);
            }
        }

        // Proper cleanup: the timer never outlives the page session
        window.addEventListener('pagehide', stopAutoRotate);

        // Classes gallery data (image files grouped by subject folder)
        const classesData = {
            // Class 3: the board photo "class 3.jpg" is the cover and always
            // comes first; the remaining photos are grouped by subject with
            // filename variants (mathh, Sociall) shown as their clean subject.
            'class-3': [
                { src: 'images/3rd/class%203.jpg', subject: 'CLASS 3' },
                { src: 'images/3rd/Math.jpg', subject: 'Math' },
                { src: 'images/3rd/mathh.jpg', subject: 'Math' },
                { src: 'images/3rd/social.jpg', subject: 'Social' },
                { src: 'images/3rd/Sociall.jpg', subject: 'Social' },
                { src: 'images/3rd/english.jpg', subject: 'English' },
                { src: 'images/3rd/telugu.jpg', subject: 'Telugu' },
                { src: 'images/3rd/hindi.jpg', subject: 'Hindi' }
            ],
            // Class 4: two class-named board photos lead as CLASS 4; the rest
            // are grouped by subject (mathh shown as Math, Sciencee/scuiencee
            // as Science, ART as Art, It as IT).
            'class-4': [
                { src: 'images/4th/Class%204.jpg', subject: 'CLASS 4' },
                { src: 'images/4th/Class%204%20.jpg', subject: 'CLASS 4' },
                { src: 'images/4th/math.jpg', subject: 'Math' },
                { src: 'images/4th/mathh.jpg', subject: 'Math' },
                { src: 'images/4th/Science.jpg', subject: 'Science' },
                { src: 'images/4th/Sciencee.jpg', subject: 'Science' },
                { src: 'images/4th/scuiencee.jpg', subject: 'Science' },
                { src: 'images/4th/Social.jpg', subject: 'Social' },
                { src: 'images/4th/English.jpg', subject: 'English' },
                { src: 'images/4th/Hindi.jpg', subject: 'Hindi' },
                { src: 'images/4th/ART.jpg', subject: 'Art' },
                { src: 'images/4th/It.jpg', subject: 'IT' }
            ],
            // Class 5: "Class 5.jpg" is the cover; filename variants
            // (Englishh, sciencee/scienceeee, Sociall/Socialll) are normalised.
            'class-5': [
                { src: 'images/5th/Class%205.jpg', subject: 'CLASS 5' },
                { src: 'images/5th/Math.jpg', subject: 'Math' },
                { src: 'images/5th/Science.jpg', subject: 'Science' },
                { src: 'images/5th/sciencee.jpg', subject: 'Science' },
                { src: 'images/5th/scienceeee.jpg', subject: 'Science' },
                { src: 'images/5th/Social.jpg', subject: 'Social' },
                { src: 'images/5th/Sociall.jpg', subject: 'Social' },
                { src: 'images/5th/Socialll.jpg', subject: 'Social' },
                { src: 'images/5th/English.jpg', subject: 'English' },
                { src: 'images/5th/Englishh.jpg', subject: 'English' },
                { src: 'images/5th/Hindi.jpg', subject: 'Hindi' }
            ],
            // Class 6: three subject photos only - no class-named cover image
            // exists in images/6th/, so none is added.
            'class-6': [
                { src: 'images/6th/English.jpg', subject: 'English' },
                { src: 'images/6th/Telugu.jpg', subject: 'Telugu' },
                { src: 'images/6th/Hindi.jpg', subject: 'Hindi' }
            ],
            'class-7': [
                { src: 'images/7th/math.jpeg', subject: 'Math' },
                { src: 'images/7th/math%20(2).jpeg', subject: 'Math' },
                { src: 'images/7th/math%20(3).jpeg', subject: 'Math' },
                { src: 'images/7th/science.jpeg', subject: 'Science' },
                { src: 'images/7th/science.jpg', subject: 'Science' },
                { src: 'images/7th/social.jpeg', subject: 'Social' },
                { src: 'images/7th/social.jpg', subject: 'Social' },
                { src: 'images/7th/social%20(2).jpeg', subject: 'Social' },
                { src: 'images/7th/social%20(2).jpg', subject: 'Social' },
                { src: 'images/7th/sociall.jpeg', subject: 'Social' },
                { src: 'images/7th/socialll.jpeg', subject: 'Social' },
                { src: 'images/7th/socialll.jpg', subject: 'Social' },
                { src: 'images/7th/socialll%20(2).jpg', subject: 'Social' },
                { src: 'images/7th/english.jpeg', subject: 'English' },
                { src: 'images/7th/english.jpg', subject: 'English' },
                { src: 'images/7th/telugu.jpg', subject: 'Telugu' },
                { src: 'images/7th/teluguu.jpg', subject: 'Telugu' },
                { src: 'images/7th/teluguu%20(2).jpg', subject: 'Telugu' },
                { src: 'images/7th/hindii.jpg', subject: 'Hindi' },
                { src: 'images/7th/sanskrit.jpeg', subject: 'Sanskrit' }
            ],
            // Class 8: every valid photo from images/8th/ (originals kept
            // untouched). Filenames are deliberately ignored — each gallery
            // tile displays only the clean title CLASS 8, exactly like the
            // other class galleries.
            'class-8': [
                { src: 'images/8th/Copy%20of%2020261031_142247.jpg', subject: 'CLASS 8' },
                { src: 'images/8th/Copy%20of%2020261031_142315.jpg', subject: 'CLASS 8' },
                { src: 'images/8th/Copy%20of%2020261031_142439.jpg', subject: 'CLASS 8' },
                { src: 'images/8th/Copy%20of%2020261031_142521.jpg', subject: 'CLASS 8' },
                { src: 'images/8th/Copy%20of%2020261031_142606.jpg', subject: 'CLASS 8' },
                { src: 'images/8th/hindi.jpg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%203.25.45%20PM.jpeg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%203.48.33%20PM.jpeg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%207.19.59%20PM.jpeg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%207.19.59%20PM%20(1).jpeg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%207.20.00%20PM.jpeg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%207.20.00%20PM%20(1).jpeg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%207.20.00%20PM%20(2).jpeg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%207.20.02%20PM%20(1).jpeg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%207.20.03%20PM.jpeg', subject: 'CLASS 8' },
                { src: 'images/8th/WhatsApp%20Image%202026-10-30%20at%207.20.03%20PM%20(1).jpeg', subject: 'CLASS 8' }
            ],
            // Class 9: "Claass 9.jpeg" (misspelled) is the class cover and comes
            // first; the other photos are grouped by subject, with filename
            // variants (Mathh/MAThh, Engglish/Englishh, Social/Sociall/
            // socialll/socialllll/socialalallll/Sociallllllllllll, Sanskrittt)
            // shown as their clean subject names.
            'class-9': [
                { src: 'images/9th/Claass%209.jpeg', subject: 'CLASS 9' },
                { src: 'images/9th/Math.jpeg', subject: 'Math' },
                { src: 'images/9th/Mathh%20(2).jpeg', subject: 'Math' },
                { src: 'images/9th/MAThh.jpeg', subject: 'Math' },
                { src: 'images/9th/Science.jpg', subject: 'Science' },
                { src: 'images/9th/Social.jpeg', subject: 'Social' },
                { src: 'images/9th/Sociall.jpeg', subject: 'Social' },
                { src: 'images/9th/socialll.jpeg', subject: 'Social' },
                { src: 'images/9th/socialllll.jpeg', subject: 'Social' },
                { src: 'images/9th/socialalallll.jpeg', subject: 'Social' },
                { src: 'images/9th/Sociallllllllllll.jpeg', subject: 'Social' },
                { src: 'images/9th/Engglish.jpg', subject: 'English' },
                { src: 'images/9th/Englishh.jpeg', subject: 'English' },
                { src: 'images/9th/Telugu.jpeg', subject: 'Telugu' },
                { src: 'images/9th/Hindi.jpeg', subject: 'Hindi' },
                { src: 'images/9th/Sanskrit.jpeg', subject: 'Sanskrit' },
                { src: 'images/9th/Sanskrit.jpg', subject: 'Sanskrit' },
                { src: 'images/9th/Sanskrittt.jpeg', subject: 'Sanskrit' }
            ],
            'class-10': [
                { src: 'images/10th/math.jpeg', subject: 'Math' },
                { src: 'images/10th/math%20(2).jpeg', subject: 'Math' },
                { src: 'images/10th/math%20(3).jpeg', subject: 'Math' },
                { src: 'images/10th/mathh.jpeg', subject: 'Math' },
                { src: 'images/10th/science.jpeg', subject: 'Science' },
                { src: 'images/10th/science%20(2).jpeg', subject: 'Science' },
                { src: 'images/10th/science%20(3).jpeg', subject: 'Science' },
                { src: 'images/10th/scienceee.jpeg', subject: 'Science' },
                { src: 'images/10th/scince.jpeg', subject: 'Science' },
                { src: 'images/10th/social.jpeg', subject: 'Social' },
                { src: 'images/10th/social%20(2).jpeg', subject: 'Social' },
                { src: 'images/10th/sociall.jpeg', subject: 'Social' },
                { src: 'images/10th/socialll.jpeg', subject: 'Social' },
                { src: 'images/10th/sociallll.jpeg', subject: 'Social' },
                { src: 'images/10th/social%3Blll.jpeg', subject: 'Social' },
                { src: 'images/10th/socialllll.jpeg', subject: 'Social' },
                { src: 'images/10th/socialllllllllll.jpeg', subject: 'Social' },
                { src: 'images/10th/socialllllllllllllllllll.jpeg', subject: 'Social' },
                { src: 'images/10th/english.jpeg', subject: 'English' },
                { src: 'images/10th/english%20(2).jpeg', subject: 'English' },
                { src: 'images/10th/english%20(3).jpeg', subject: 'English' },
                { src: 'images/10th/telugu.jpeg', subject: 'Telugu' },
                { src: 'images/10th/teluguuuuuu.jpeg', subject: 'Telugu' },
                { src: 'images/10th/hindi.jpeg', subject: 'Hindi' },
                { src: 'images/10th/hindii.jpeg', subject: 'Hindi' },
                { src: 'images/10th/hindiiii.jpeg', subject: 'Hindi' },
                { src: 'images/10th/sanskrit.jpeg', subject: 'Sanskrit' }
            ],
            // IT subject gallery: every photo from images/IT/ (originals kept
            // untouched; filenames that are duplicates or numbered copies all
            // display as the clean subject title IT).
            'class-it': [
                { src: 'images/IT/It.jpg', subject: 'IT' },
                { src: 'images/IT/it%20(2).jpg', subject: 'IT' },
                { src: 'images/IT/it%20(3).jpg', subject: 'IT' },
                { src: 'images/IT/it%20(5).jpg', subject: 'IT' },
                { src: 'images/IT/it%20(6).jpg', subject: 'IT' },
                { src: 'images/IT/it%20(7).jpg', subject: 'IT' },
                { src: 'images/IT/it%20(9).jpg', subject: 'IT' },
                { src: 'images/IT/it%20(11).jpg', subject: 'IT' },
                { src: 'images/IT/it%20(14).jpg', subject: 'IT' },
                { src: 'images/IT/it%20(15).jpg', subject: 'IT' }
            ]
        };

        const classOrder = ['class-3', 'class-4', 'class-5', 'class-6', 'class-7', 'class-8', 'class-9', 'class-10', 'class-it'];
        let activeClassKey = 'class-10';

        // Subject tabs read differently for the IT gallery (a subject, not a
        // class year), so the label comes from this mapping.
        function classTabLabel(key) {
            return key === 'class-it' ? 'IT' : 'Class ' + key.split('-')[1];
        }

        function classHeadingLabel(key) {
            return key === 'class-it' ? 'IT' : 'CLASS ' + key.split('-')[1].toUpperCase();
        }

        // Initialize classes gallery
        function initClassesGallery() {
            const classPicker = document.getElementById('classPicker');
            const galleryGrid = document.getElementById('galleryGrid');
            if (!classPicker || !galleryGrid) return;

            classOrder.forEach(key => {
                const tab = document.createElement('div');
                tab.className = 'category-tab';
                tab.dataset.classKey = key;
                tab.textContent = classTabLabel(key);
                tab.addEventListener('click', () => selectClass(key, { pushHistory: true }));
                classPicker.appendChild(tab);
            });

            selectClass('class-10');
        }

        function selectClass(key, options) {
            options = options || {};
            const previousKey = activeClassKey;
            const changed = previousKey !== key;

            document.querySelectorAll('.class-picker .category-tab').forEach(tab => {
                tab.classList.toggle('active', tab.dataset.classKey === key);
            });
            const caption = document.getElementById('galleryCaption');
            if (caption) {
                caption.textContent = classHeadingLabel(key);
            }

            activeClassKey = key;

            const galleryGrid = document.getElementById('galleryGrid');
            const items = classesData[key] || [];
            galleryGrid.innerHTML = '';

            if (items.length === 0) {
                const emptyState = document.createElement('div');
                emptyState.className = 'gallery-empty';
                emptyState.innerHTML = `
                    <p>No images available for this class yet</p>
                    <span>Images will be added soon</span>
                `;
                galleryGrid.appendChild(emptyState);
                if (options.pushHistory) kdOnClassSelected(key, previousKey, changed);
                return;
            }

            items.forEach((item, index) => {
                const figure = document.createElement('figure');
                figure.className = 'gallery-item';
                const thumb = thumbFor(item.src);
                figure.innerHTML = `
                    <img src="${thumb}" alt="${item.subject} activity" loading="lazy" decoding="async">
                    <figcaption>${item.subject}</figcaption>
                `;
                // If a thumbnail is ever missing (e.g. a newly uploaded photo),
                // fall back to the full-resolution original automatically.
                if (thumb !== item.src) {
                    const thumbImg = figure.querySelector('img');
                    thumbImg.addEventListener('error', () => { thumbImg.src = item.src; }, { once: true });
                }
                // Click to expand in the image viewer
                figure.addEventListener('click', () => openImageViewer(items, index, {
                    source: 'gallery',
                    classKey: key,
                    subject: item.subject
                }));
                galleryGrid.appendChild(figure);
            });

            if (options.pushHistory) kdOnClassSelected(key, previousKey, changed);
        }

        initClassesGallery();

        // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');

        // Open/close the mobile menu; lock background scrolling while it is open
        function closeMobileMenu() {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.classList.remove('menu-open');
        }

        function isMenuOpen() {
            return navMenu.classList.contains('active');
        }

        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            const open = navMenu.classList.contains('active');
            document.body.classList.toggle('menu-open', open);
            menuToggle.setAttribute('aria-expanded', String(open));
        });

        // Close the menu when tapping anywhere outside the panel or hamburger
        document.addEventListener('pointerdown', (e) => {
            if (!isMenuOpen()) return;
            if (navMenu.contains(e.target) || menuToggle.contains(e.target)) return;
            closeMobileMenu();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isMenuOpen()) closeMobileMenu();
        });

        // Stop auto-rotation while the tab is hidden (saves battery / CPU)
        function pauseAutoRotate() {
            stopAutoRotate();
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                pauseAutoRotate();
            } else {
                startAutoRotate();
            }
        });

        // Finger swipes rotate the featured carousel; vertical swipes keep
        // scrolling the page naturally (touch-action: pan-y on the container).
        (function initCarouselSwipe() {
            const zone = carousel;
            if (!zone) return;

            let startX = 0;
            let startY = 0;
            let tracking = false;

            zone.addEventListener('touchstart', (e) => {
                if (e.touches.length !== 1) return;
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
                tracking = true;
                pauseAutoRotate();
            }, { passive: true });

            zone.addEventListener('touchend', (e) => {
                if (!tracking) return;
                tracking = false;
                const touch = e.changedTouches[0];
                if (!touch) return;
                const dx = touch.clientX - startX;
                const dy = touch.clientY - startY;
                if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                    // Browsers emit the trailing click of this gesture within
                    // a few ms; the flag self-clears once that click has had
                    // time to fire, so the NEXT tap still opens the viewer.
                    carouselSwipeSuppressedClick = true;
                    setTimeout(() => { carouselSwipeSuppressedClick = false; }, 150);
                    dx < 0 ? nextSlide(true) : prevSlide(true);
                }
                startAutoRotate();
            }, { passive: true });

            zone.addEventListener('touchcancel', () => {
                tracking = false;
                startAutoRotate();
            }, { passive: true });
        })();

        // Header scroll effect
        const header = document.getElementById('header');
        let headerIsScrolled = false;

        // Smooth scrolling and active navigation
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    // History-aware section navigation (pushes a real entry so
                    // Back returns to the previous section / class state).
                    if (window.KD_NAV) {
                        window.KD_NAV.navigateSection(targetId);
                    } else {
                        const headerHeight = header.offsetHeight;
                        window.scrollTo({
                            top: Math.max(0, targetSection.offsetTop - headerHeight),
                            behavior: REDUCED_MOTION ? 'auto' : 'smooth'
                        });
                    }

                    // Close mobile menu if open
                    closeMobileMenu();
                }
            });
        });

        // Update active navigation on scroll
        function updateActiveNav() {
            const scrollPosition = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        const href = link.getAttribute('href').substring(1);
                        if (href === sectionId) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }

        // Loading screen: dismisses shortly after load, with a hard cap so a
        // slow photograph can never leave a phone visitor staring at the loader.
        (function initLoader() {
            const loader = document.getElementById('loader');
            if (!loader) return;
            let hidden = false;
            const hideLoader = () => {
                if (hidden) return;
                hidden = true;
                loader.classList.add('hidden');
            };
            if (document.readyState === 'complete') {
                setTimeout(hideLoader, 1500);
            } else {
                window.addEventListener('load', () => setTimeout(hideLoader, 1500), { once: true });
            }
            setTimeout(hideLoader, 3500);
        })();

        // Hero parallax: a desktop flourish only. On phones it repaints the
        // 3D carousel on every scrolled frame, so narrow / touch screens keep
        // the carousel still. The parallax shift is capped so the container
        // (cards + previous/next controls) never slides under the Classes
        // section: 44px still fits inside the hero's reserved bottom padding
        // with a clear gap above Classes on every desktop/tablet viewport.
        const parallaxEl = document.querySelector('.hero .carousel-container');
        const parallaxOffQuery = window.matchMedia('(max-width: 768px), (hover: none) and (pointer: coarse)');
        const PARALLAX_FACTOR = 0.5;
        const PARALLAX_MAX = 44;

        function applyHeroParallax() {
            if (!parallaxEl) return;
            if (parallaxOffQuery.matches) {
                if (parallaxEl.style.transform) parallaxEl.style.transform = '';
                return;
            }
            const scrolled = window.pageYOffset || 0;
            const shift = Math.min(scrolled * PARALLAX_FACTOR, PARALLAX_MAX);
            parallaxEl.style.transform = shift > 0 ? `translateY(${shift}px)` : '';
        }

        // One rAF-throttled scroll handler drives the header state, the active
        // nav link and the parallax - at most one layout read per frame.
        let scrollTicking = false;
        window.addEventListener('scroll', () => {
            if (scrollTicking) return;
            scrollTicking = true;
            requestAnimationFrame(() => {
                scrollTicking = false;
                const isScrolled = (window.scrollY || 0) > 100;
                if (isScrolled !== headerIsScrolled) {
                    headerIsScrolled = isScrolled;
                    header.classList.toggle('scrolled', isScrolled);
                }
                updateActiveNav();
                applyHeroParallax();
            });
        }, { passive: true });
        applyHeroParallax();

        /* ========== Premium Theme System (Dark default / Light) ========== */

        const THEME_STORAGE_KEY = 'kd-theme';
        const themeToggleBtn = document.getElementById('themeToggle');
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let themeAnimRunning = false;

        function getTheme() {
            return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        }

        // Centralised switch - HTML + CSS variables handle every section,
        // nothing here touches individual elements or the carousel.
        function setTheme(theme) {
            if (theme === 'light') {
                document.documentElement.setAttribute('data-theme', 'light');
            } else {
                document.documentElement.removeAttribute('data-theme');
            }
            if (themeToggleBtn) {
                themeToggleBtn.setAttribute(
                    'aria-label',
                    theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
                );
                themeToggleBtn.setAttribute(
                    'title',
                    theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
                );
            }
            try {
                localStorage.setItem(THEME_STORAGE_KEY, theme);
            } catch (err) { /* storage unavailable */ }
        }

        // Largest distance from the wave origin to any viewport corner
        function waveRadius(x, y) {
            const dx = Math.max(x, window.innerWidth - x);
            const dy = Math.max(y, window.innerHeight - y);
            return Math.hypot(dx, dy);
        }

        // Fallback for browsers without the View Transitions API:
        // a soft colour wave (new theme with a subtle accent rim) expands
        // from the toggle button, and text/surface colours glide as it passes.
        function fallbackWaveTransition(x, y, nextTheme) {
            const maxDistance = waveRadius(x, y) + 80;
            const wave = document.createElement('div');
            wave.className = 'theme-wave';
            const core = nextTheme === 'light' ? '#F4F0E6' : '#0A0A0A';
            const rim = nextTheme === 'light'
                ? 'rgba(128, 81, 181, 0.16)'
                : 'rgba(0, 255, 255, 0.18)';

            wave.style.left = x + 'px';
            wave.style.top = y + 'px';
            wave.style.width = maxDistance * 2 + 'px';
            wave.style.height = maxDistance * 2 + 'px';
            wave.style.background =
                'radial-gradient(circle, ' + core + ' 0%, ' + core + ' 60%, ' + rim + ' 82%, ' + core + ' 100%)';
            document.body.appendChild(wave);

            const waveAnimation = wave.animate(
                [
                    { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
                    { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.8 },
                    { transform: 'translate(-50%, -50%) scale(1)', opacity: 0 }
                ],
                { duration: 1400, easing: 'cubic-bezier(0.65, 0, 0.25, 1)' }
            );

            // Swap the theme while the wave still covers most of the screen
            setTimeout(() => {
                document.documentElement.classList.add('theme-transition');
                setTheme(nextTheme);
                setTimeout(() => {
                    document.documentElement.classList.remove('theme-transition');
                }, 1000);
            }, 620);

            waveAnimation.finished.finally(() => {
                wave.remove();
                themeAnimRunning = false;
            });
        }

        // Premium wave: the new theme spreads as an organic circle from the
        // toggle button using the View Transitions API where available.
        function waveTransition(x, y, nextTheme) {
            if (themeAnimRunning) return;
            themeAnimRunning = true;

            // Watchdog: if a transition never settles (e.g. the page is
            // hidden and no rendering frames are produced), re-enable the
            // toggle so it can't get stuck.
            window.setTimeout(() => { themeAnimRunning = false; }, 1800);

            if (prefersReducedMotion) {
                setTheme(nextTheme);
                themeAnimRunning = false;
                return;
            }

            if (document.startViewTransition) {
                const maxDistance = waveRadius(x, y);
                const transition = document.startViewTransition(() => setTheme(nextTheme));

                transition.ready.then(() => {
                    document.documentElement.animate(
                        {
                            clipPath: [
                                'circle(' + (maxDistance * 0.02) + 'px at ' + x + 'px ' + y + 'px)',
                                'circle(' + (maxDistance + 60) + 'px at ' + x + 'px ' + y + 'px)'
                            ]
                        },
                        {
                            duration: 1100,
                            easing: 'cubic-bezier(0.65, 0, 0.2, 1)',
                            pseudoElement: '::view-transition-new(root)'
                        }
                    );
                }).catch(() => {});

                transition.finished.finally(() => {
                    themeAnimRunning = false;
                });
            } else {
                fallbackWaveTransition(x, y, nextTheme);
            }
        }

        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', () => {
                const rect = themeToggleBtn.getBoundingClientRect();
                const x = rect.left + rect.width / 2;
                const y = rect.top + rect.height / 2;
                waveTransition(x, y, getTheme() === 'dark' ? 'light' : 'dark');
            });
        }

        /* ========== Gallery Image Viewer (click to expand) ========== */

        const viewerState = {
            overlay: null,
            stage: null,
            img: null,
            subjectEl: null,
            countEl: null,
            descEl: null,
            prevBtn: null,
            nextBtn: null,
            closeBtn: null,
            items: [],
            index: 0,
            meta: null,
            open: false,
            busy: false,
            closing: false,
            timers: [],
            // Hooks assigned by the in-app history controller below.
            onOpen: null,
            onRequestClose: null,
            onStep: null,
            onZoomChange: null,
            isZoomed: null,
            getZoom: null,
            resetZoomAnimated: null,
            applyZoom: null
        };

        const VIEWER_FADE_MS = 250;
        const VIEWER_ZOOM_MS = 420;

        // Build the full-screen viewer once; all chrome is styled from theme
        // variables, so Dark / Light modes need no extra handling here.
        function ensureImageViewer() {
            if (viewerState.overlay) return;

            const overlay = document.createElement('div');
            overlay.id = 'imageView';
            overlay.className = 'image-viewer';
            overlay.setAttribute('role', 'dialog');
            overlay.setAttribute('aria-modal', 'true');
            overlay.setAttribute('aria-label', 'Expanded image viewer');
            overlay.innerHTML = `
                <button type="button" class="viewer-btn viewer-close" id="viewerClose" aria-label="Close viewer">&#215;</button>
                <div class="viewer-stage" id="viewerStage">
                    <img class="viewer-img" id="viewerImg" alt="" decoding="async">
                </div>
                <div class="viewer-bar">
                    <button type="button" class="viewer-btn viewer-nav" id="viewerPrev" aria-label="Previous image">&#8249;</button>
                    <div class="viewer-caption">
                        <p class="viewer-subject" id="viewerSubject"></p>
                        <p class="viewer-count" id="viewerCount"></p>
                        <p class="viewer-desc" id="viewerDesc" hidden></p>
                    </div>
                    <button type="button" class="viewer-btn viewer-nav" id="viewerNext" aria-label="Next image">&#8250;</button>
                </div>
            `;
            document.body.appendChild(overlay);

            viewerState.overlay = overlay;
            viewerState.stage = overlay.querySelector('#viewerStage');
            viewerState.img = overlay.querySelector('#viewerImg');
            viewerState.subjectEl = overlay.querySelector('#viewerSubject');
            viewerState.countEl = overlay.querySelector('#viewerCount');
            viewerState.descEl = overlay.querySelector('#viewerDesc');
            viewerState.prevBtn = overlay.querySelector('#viewerPrev');
            viewerState.nextBtn = overlay.querySelector('#viewerNext');
            viewerState.closeBtn = overlay.querySelector('#viewerClose');

            viewerState.closeBtn.addEventListener('click', requestCloseImageViewer);
            viewerState.prevBtn.addEventListener('click', () => stepImageViewer(-1));
            viewerState.nextBtn.addEventListener('click', () => stepImageViewer(1));

            // ---- Touch & mouse zoom / pan / swipe ---------------------------------
            // One finger at fit-to-screen = swipe to the next/previous photo.
            // Pinch with two fingers = zoom (1x - 5x) around the fingers.
            // One finger while zoomed = pan the photograph inside the stage.
            // Double-tap (touch) / double-click (mouse) = toggle zoom in / reset.
            // Vertical drags never scroll the page behind the open viewer.
            const stage = viewerState.stage;
            const imgEl = viewerState.img;
            const MAX_ZOOM = 5;
            const DOUBLE_TAP_ZOOM = 2.5;
            const DOUBLE_TAP_MS = 340;
            const DOUBLE_TAP_DIST = 40;

            const zoom = {
                scale: 1, x: 0, y: 0,
                mode: null,               // 'pinch' | 'pan' | 'swipe' | null
                startX: 0, startY: 0, startOX: 0, startOY: 0,
                pinchDist: 1, pinchScale: 1, pinchMX: 0, pinchMY: 0, pinchOX: 0, pinchOY: 0,
                touchStartTime: 0,
                lastTapTime: 0, lastTapX: 0, lastTapY: 0,
                lastTouchAt: 0,
                mouse: null
            };

            // Centre and usable area of the stage (inside its padding); the
            // photograph is flex-centred here and scaled from its own centre.
            function stageContentCentre() {
                const box = stage.getBoundingClientRect();
                const cs = getComputedStyle(stage);
                const pl = parseFloat(cs.paddingLeft) || 0;
                const pr = parseFloat(cs.paddingRight) || 0;
                const pt = parseFloat(cs.paddingTop) || 0;
                const pb = parseFloat(cs.paddingBottom) || 0;
                const availW = stage.clientWidth - pl - pr;
                const availH = stage.clientHeight - pt - pb;
                return {
                    x: box.left + pl + availW / 2,
                    y: box.top + pt + availH / 2,
                    availW: availW,
                    availH: availH
                };
            }

            function applyZoomTransform(animate) {
                imgEl.style.transition = animate ? '' : 'none';
                imgEl.style.transform = 'translate3d(' + zoom.x.toFixed(2) + 'px, ' + zoom.y.toFixed(2) + 'px, 0) scale(' + zoom.scale.toFixed(4) + ')';
            }

            // Keep the photograph inside the stage: when a scaled side is
            // smaller than the stage it stays centred, otherwise it can pan
            // exactly to its own edge and no further.
            function clampZoomPan() {
                const nw = imgEl.naturalWidth;
                const nh = imgEl.naturalHeight;
                if (!nw || !nh) { zoom.x = 0; zoom.y = 0; return; }
                const c = stageContentCentre();
                const fit = Math.min(c.availW / nw, c.availH / nh);
                const maxX = Math.max(0, (nw * fit * zoom.scale - c.availW) / 2);
                const maxY = Math.max(0, (nh * fit * zoom.scale - c.availH) / 2);
                zoom.x = Math.min(maxX, Math.max(-maxX, zoom.x));
                zoom.y = Math.min(maxY, Math.max(-maxY, zoom.y));
            }

            function resetZoom(animate) {
                zoom.scale = 1; zoom.x = 0; zoom.y = 0; zoom.mode = null;
                zoom.lastTapTime = 0;
                if (animate) {
                    imgEl.style.transition = '';
                    imgEl.style.transform = '';
                } else {
                    imgEl.style.transition = 'none';
                    imgEl.style.transform = '';
                    requestAnimationFrame(() => { if (!zoom.mode) imgEl.style.transition = ''; });
                }
            }

            // Called whenever the displayed photograph changes: a new image
            // always opens fit-to-screen and centred.
            viewerState.resetZoom = function () {
                zoom.scale = 1; zoom.x = 0; zoom.y = 0; zoom.mode = null; zoom.mouse = null;
                zoom.lastTapTime = 0;
                imgEl.style.transition = '';
                imgEl.style.transform = '';
            };

            function zoomAt(clientX, clientY, targetScale) {
                const c = stageContentCentre();
                const mx = clientX - c.x;
                const my = clientY - c.y;
                // Keep the tapped point under the finger while scaling 1x -> target
                zoom.x = mx * (1 - targetScale);
                zoom.y = my * (1 - targetScale);
                zoom.scale = targetScale;
                clampZoomPan();
                applyZoomTransform(true);
            }

            function toggleZoomAt(clientX, clientY) {
                if (zoom.scale > 1.05) {
                    resetZoom(true);
                } else {
                    zoomAt(clientX, clientY, DOUBLE_TAP_ZOOM);
                }
                notifyZoomChange();
            }

            // Zoom state is shared with the history controller: zooming in adds
            // a history layer, zooming back out manually removes it again.
            function notifyZoomChange() {
                if (viewerState.onZoomChange) {
                    viewerState.onZoomChange(zoom.scale > 1.02, { scale: zoom.scale, x: zoom.x, y: zoom.y });
                }
            }

            viewerState.isZoomed = function () { return zoom.scale > 1.02; };
            viewerState.getZoom = function () { return { scale: zoom.scale, x: zoom.x, y: zoom.y }; };
            viewerState.resetZoomAnimated = function () { resetZoom(true); };
            viewerState.applyZoom = function (payload) {
                if (!payload) return;
                zoom.scale = Math.min(MAX_ZOOM, Math.max(1, Number(payload.scale) || 1));
                zoom.x = Number(payload.x) || 0;
                zoom.y = Number(payload.y) || 0;
                zoom.mode = null;
                zoom.mouse = null;
                clampZoomPan();
                applyZoomTransform(true);
            };

            stage.addEventListener('touchstart', (e) => {
                if (!viewerState.open) return;
                zoom.lastTouchAt = Date.now();

                if (e.touches.length >= 2) {
                    // Two fingers: pinch-zoom, never a swipe
                    if (e.cancelable) e.preventDefault();
                    zoom.mode = 'pinch';
                    zoom.lastTapTime = 0;
                    const t1 = e.touches[0];
                    const t2 = e.touches[1];
                    zoom.pinchDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
                    zoom.pinchScale = zoom.scale;
                    zoom.pinchOX = zoom.x;
                    zoom.pinchOY = zoom.y;
                    const c = stageContentCentre();
                    zoom.pinchMX = (t1.clientX + t2.clientX) / 2 - c.x;
                    zoom.pinchMY = (t1.clientY + t2.clientY) / 2 - c.y;
                    imgEl.style.transition = 'none';
                    return;
                }

                if (e.touches.length !== 1) return;
                const t = e.touches[0];
                zoom.touchStartTime = Date.now();
                if (zoom.scale > 1.001) {
                    // Zoomed in: one finger pans the photograph instead of
                    // changing to another image (a quick tap still counts
                    // toward double-tap-to-reset).
                    zoom.mode = 'pan';
                    zoom.startX = t.clientX;
                    zoom.startY = t.clientY;
                    zoom.startOX = zoom.x;
                    zoom.startOY = zoom.y;
                    imgEl.style.transition = 'none';
                } else {
                    zoom.mode = 'swipe';
                    zoom.startX = t.clientX;
                    zoom.startY = t.clientY;
                }
            }, { passive: false });

            stage.addEventListener('touchmove', (e) => {
                if (zoom.mode === 'pinch' && e.touches.length >= 2) {
                    if (e.cancelable) e.preventDefault();
                    const t1 = e.touches[0];
                    const t2 = e.touches[1];
                    const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
                    const nextScale = Math.min(MAX_ZOOM, Math.max(1, zoom.pinchScale * (dist / zoom.pinchDist)));
                    const ratio = nextScale / zoom.pinchScale;
                    const c = stageContentCentre();
                    const mx = (t1.clientX + t2.clientX) / 2 - c.x;
                    const my = (t1.clientY + t2.clientY) / 2 - c.y;
                    // The point of the photograph under the fingers follows
                    // the fingers' midpoint while they spread or pinch in.
                    zoom.scale = nextScale;
                    zoom.x = mx - ratio * (zoom.pinchMX - zoom.pinchOX);
                    zoom.y = my - ratio * (zoom.pinchMY - zoom.pinchOY);
                    clampZoomPan();
                    applyZoomTransform(false);
                    return;
                }
                if (zoom.mode === 'pan' && e.touches.length === 1) {
                    if (e.cancelable) e.preventDefault();
                    const t = e.touches[0];
                    zoom.x = zoom.startOX + (t.clientX - zoom.startX);
                    zoom.y = zoom.startOY + (t.clientY - zoom.startY);
                    clampZoomPan();
                    applyZoomTransform(false);
                }
            }, { passive: false });

            // A completed quick tap. The first tap only arms the double-tap
            // timer; the second one within range toggles zoom (in or out).
            function handleViewerTap(x, y, now, e) {
                const sinceLast = now - zoom.lastTapTime;
                const nearLast = Math.hypot(x - zoom.lastTapX, y - zoom.lastTapY) < DOUBLE_TAP_DIST;
                if (zoom.lastTapTime > 0 && sinceLast < DOUBLE_TAP_MS && nearLast) {
                    zoom.lastTapTime = 0;
                    if (e && e.cancelable) e.preventDefault();
                    toggleZoomAt(x, y);
                    return true;
                }
                zoom.lastTapTime = now;
                zoom.lastTapX = x;
                zoom.lastTapY = y;
                return false;
            }

            function endViewerTouch(e) {
                if (zoom.mode === 'pinch') {
                    if (e.touches && e.touches.length >= 1) {
                        // One finger lifted: keep panning with the remaining one
                        const t = e.touches[0];
                        zoom.mode = 'pan';
                        zoom.startX = t.clientX;
                        zoom.startY = t.clientY;
                        zoom.startOX = zoom.x;
                        zoom.startOY = zoom.y;
                        zoom.touchStartTime = Date.now();
                        return;
                    }
                    zoom.mode = null;
                    if (zoom.scale <= 1.02) {
                        resetZoom(true);
                    } else {
                        clampZoomPan();
                        applyZoomTransform(true);
                    }
                    notifyZoomChange();
                    return;
                }

                if (zoom.mode === 'pan') {
                    if (e.touches && e.touches.length > 0) return;
                    zoom.mode = null;
                    const panTouch = e.changedTouches && e.changedTouches[0];
                    const panNow = Date.now();
                    if (panTouch) {
                        const pdx = panTouch.clientX - zoom.startX;
                        const pdy = panTouch.clientY - zoom.startY;
                        const pMoved = Math.hypot(pdx, pdy);
                        if (pMoved < 12 && (panNow - zoom.touchStartTime) < 300) {
                            if (handleViewerTap(panTouch.clientX, panTouch.clientY, panNow, e)) return;
                        } else {
                            zoom.lastTapTime = 0;
                        }
                    }
                    if (zoom.scale <= 1.02) {
                        resetZoom(true);
                    } else {
                        clampZoomPan();
                        applyZoomTransform(true);
                    }
                    notifyZoomChange();
                    return;
                }

                if (zoom.mode !== 'swipe') return;
                zoom.mode = null;
                const touch = e.changedTouches && e.changedTouches[0];
                if (!touch) return;
                const dx = touch.clientX - zoom.startX;
                const dy = touch.clientY - zoom.startY;
                const moved = Math.hypot(dx, dy);
                const now = Date.now();

                if (moved < 12 && (now - zoom.touchStartTime) < 300) {
                    handleViewerTap(touch.clientX, touch.clientY, now, e);
                    return;
                }

                // Fit-to-screen horizontal swipe changes photograph (the
                // original gallery behaviour); when zoomed, swipes were pans.
                if (zoom.scale <= 1.001 && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                    zoom.lastTapTime = 0;
                    stepImageViewer(dx < 0 ? 1 : -1);
                }
            }

            stage.addEventListener('touchend', endViewerTouch, { passive: false });
            stage.addEventListener('touchcancel', () => {
                zoom.mode = null;
                zoom.mouse = null;
                if (zoom.scale <= 1.02) {
                    resetZoom(true);
                } else {
                    clampZoomPan();
                    applyZoomTransform(true);
                }
                notifyZoomChange();
            }, { passive: true });

            // Desktop: double-click toggles zoom; dragging pans a zoomed photo.
            stage.addEventListener('dblclick', (e) => {
                if (!viewerState.open) return;
                if (Date.now() - zoom.lastTouchAt < 700) return; // touch path already handled it
                e.preventDefault();
                toggleZoomAt(e.clientX, e.clientY);
            });

            stage.addEventListener('mousedown', (e) => {
                if (!viewerState.open || zoom.scale <= 1.05 || e.button !== 0) return;
                e.preventDefault();
                zoom.mouse = { x: e.clientX, y: e.clientY, ox: zoom.x, oy: zoom.y };
                imgEl.style.transition = 'none';
            });

            window.addEventListener('mousemove', (e) => {
                if (!zoom.mouse) return;
                zoom.x = zoom.mouse.ox + (e.clientX - zoom.mouse.x);
                zoom.y = zoom.mouse.oy + (e.clientY - zoom.mouse.y);
                clampZoomPan();
                applyZoomTransform(false);
            });

            window.addEventListener('mouseup', () => {
                if (!zoom.mouse) return;
                zoom.mouse = null;
                clampZoomPan();
                applyZoomTransform(true);
            });

            // iOS Safari page-pinch guard while the viewer owns the gesture
            overlay.addEventListener('gesturestart', (e) => e.preventDefault());
            imgEl.setAttribute('draggable', 'false');
            imgEl.addEventListener('dragstart', (e) => e.preventDefault());

            // Viewport changes (rotation, mobile URL bar) keep a zoomed
            // photograph within bounds without losing the visitor's zoom.
            window.addEventListener('resize', () => {
                if (!viewerState.open || zoom.scale <= 1.001) return;
                clampZoomPan();
                applyZoomTransform(false);
            });
        }

        // Find the currently displayed gallery thumbnail so the open/close
        // animation can connect the viewer to its original position.
        function thumbRectFor(viewerIndex) {
            const item = viewerState.items[viewerIndex];
            if (!item || !item.src) return null;
            // Grid tiles and carousel cards now display the small thumbnail,
            // so match on either the thumbnail or the original photograph.
            const thumb = thumbFor(item.src);
            const candidates = document.querySelectorAll('#galleryGrid .gallery-item img, #carousel .card-image img');
            for (const img of candidates) {
                const src = img.getAttribute('src');
                if (src && (src === item.src || src === thumb || img.dataset.orig === item.src)) {
                    return img.getBoundingClientRect();
                }
            }
            return null;
        }

        // Fit the full original image inside the stage without changing its
        // aspect ratio, then return the displayed size.
        function displayedFitSize() {
            const stage = viewerState.stage;
            const img = viewerState.img;
            const nw = img.naturalWidth;
            const nh = img.naturalHeight;
            if (!nw || !nh) return null;
            const scale = Math.min(stage.clientWidth / nw, stage.clientHeight / nh);
            return { width: nw * scale, height: nh * scale };
        }

        function applyViewerStart(startFromThumb) {
            const img = viewerState.img;

            if (REDUCED_MOTION) {
                img.style.transition = 'none';
                img.style.transform = '';
                img.style.opacity = '1';
                setTimeout(() => { img.style.transition = ''; }, 50);
                return;
            }

            const rect = startFromThumb ? thumbRectFor(viewerState.index) : null;
            const fit = displayedFitSize();
            let startStyle;

            if (rect && fit && rect.width > 0) {
                // Grow out of the clicked thumbnail
                const stageRect = viewerState.stage.getBoundingClientRect();
                const dx = (rect.left + rect.width / 2) - (stageRect.left + stageRect.width / 2);
                const dy = (rect.top + rect.height / 2) - (stageRect.top + stageRect.height / 2);
                const s = Math.min(Math.max(rect.width / fit.width, 0.02), 1);
                startStyle = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
            } else {
                // Subtle zoom-in for next/previous navigation
                startStyle = 'scale(0.94)';
            }

            img.style.transition = 'none';
            img.style.transform = startStyle;
            img.style.opacity = startFromThumb ? '0' : '0.3';
            void img.offsetWidth; // commit the start position without animating

            img.style.transition = '';
            setTimeout(() => {
                img.style.transform = '';
                img.style.opacity = '1';
            }, 40);
        }

        function showViewerImage(index, startFromThumb) {
            viewerState.index = index;
            const item = viewerState.items[index];
            const img = viewerState.img;
            const src = img.getAttribute('src');

            // Every photograph opens fit-to-screen, centred and un-zoomed
            if (viewerState.resetZoom) viewerState.resetZoom();

            viewerState.overlay.classList.toggle('single', viewerState.items.length < 2);
            viewerState.subjectEl.textContent = item.subject;
            viewerState.countEl.textContent = (index + 1) + ' / ' + viewerState.items.length;

            // Admin-published description (optional per image; stays completely
            // hidden while empty so visitors never see a placeholder)
            const desc = (item.description || '').trim();
            viewerState.descEl.textContent = desc;
            viewerState.descEl.hidden = desc === '';
            viewerState.overlay.classList.toggle('described', desc !== '');

            if (src !== item.src) {
                img.removeAttribute('src');
                img.style.opacity = '0';
            }
            img.setAttribute('src', item.src);
            img.setAttribute('alt', item.subject + ' activity photo');

            // Flip the class markers only after the pixels are ready so there
            // is no flash of the previous image; cached thumbnails resolve fast.
            const reveal = () => applyViewerStart(startFromThumb);
            if (img.decode) {
                img.decode().then(reveal).catch(reveal);
            } else {
                img.addEventListener('load', reveal, { once: true });
            }

            // Preload the neighbours so next/previous feels instant
            const count = viewerState.items.length;
            if (count > 1) {
                [-1, 1].forEach(offset => {
                    const neighbour = viewerState.items[(index + offset + count) % count];
                    if (neighbour) {
                        const pre = new Image();
                        pre.decoding = 'async';
                        pre.src = neighbour.src;
                    }
                });
            }
        }

        function clearViewerTimers() {
            viewerState.timers.forEach(clearTimeout);
            viewerState.timers = [];
        }

        function openImageViewer(items, index, meta) {
            if (!items || !items.length) return;
            if (viewerState.open && !viewerState.closing) return;

            ensureImageViewer();

            // If a close animation is still running (for example Forward was
            // pressed quickly), cancel it and reopen cleanly.
            if (viewerState.closing || viewerState.busy) {
                clearViewerTimers();
                viewerState.closing = false;
                viewerState.busy = false;
                viewerState.open = false;
                viewerState.overlay.classList.remove('open', 'in');
                document.body.classList.remove('viewer-open');
                const previousImg = viewerState.img;
                previousImg.removeAttribute('src');
                previousImg.style.transform = '';
                previousImg.style.opacity = '';
                if (viewerState.resetZoom) viewerState.resetZoom();
            }

            viewerState.items = items;
            viewerState.index = index;
            viewerState.meta = meta || null;
            viewerState.open = true;
            viewerState.busy = true;
            viewerState.closing = false;

            document.body.classList.add('viewer-open');
            // Suspend the featured carousel's automatic advancement behind the
            // viewer. The current slide is kept exactly where it is.
            pauseAutoRotate();
            viewerState.overlay.classList.add('open');
            showViewerImage(index, true);

            // Record the viewer layer in browser history (unless we are
            // restoring a state that was popped/forwarded to).
            if (viewerState.onOpen) viewerState.onOpen(viewerState.meta, index);

            viewerState.timers.push(setTimeout(() => {
                viewerState.overlay.classList.add('in');
            }, 40));

            viewerState.timers.push(setTimeout(() => { viewerState.busy = false; }, VIEWER_FADE_MS + 60));
            viewerState.closeBtn.focus({ preventScroll: true });
        }

        function closeImageViewer() {
            if (!viewerState.open || viewerState.closing) return;
            viewerState.closing = true;
            viewerState.busy = true;
            clearViewerTimers();

            const img = viewerState.img;
            const shrinkBack = () => {
                viewerState.overlay.classList.remove('in');
                viewerState.timers.push(setTimeout(() => {
                    viewerState.overlay.classList.remove('open');
                    document.body.classList.remove('viewer-open');
                    viewerState.open = false;
                    viewerState.busy = false;
                    viewerState.closing = false;
                    viewerState.meta = null;
                    clearViewerTimers();
                    img.removeAttribute('src');
                    img.style.transform = '';
                    img.style.opacity = '';
                    if (viewerState.resetZoom) viewerState.resetZoom();
                    viewerState.closeBtn.blur();
                    // Resume automatic advancement, re-anchored from the close
                    // moment, without touching the slide the user left on.
                    startAutoRotate();
                }, REDUCED_MOTION ? 0 : VIEWER_FADE_MS + 40));
            };

            if (REDUCED_MOTION) {
                shrinkBack();
                return;
            }

            // Reverse the opening movement back toward the thumbnail
            const rect = thumbRectFor(viewerState.index);
            const fit = displayedFitSize();
            if (rect && fit && rect.width > 0) {
                const stageRect = viewerState.stage.getBoundingClientRect();
                const dx = (rect.left + rect.width / 2) - (stageRect.left + stageRect.width / 2);
                const dy = (rect.top + rect.height / 2) - (stageRect.top + stageRect.height / 2);
                const s = Math.min(Math.max(rect.width / fit.width, 0.02), 1);
                img.style.opacity = '0';
                img.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
            } else {
                img.style.opacity = '0';
            }
            viewerState.timers.push(setTimeout(shrinkBack, VIEWER_ZOOM_MS));
        }

        // Close button / Escape. When the viewer is represented in history the
        // history controller navigates Back so the stack and the UI stay in sync;
        // otherwise close directly.
        function requestCloseImageViewer() {
            if (!viewerState.open || viewerState.closing) return;
            if (viewerState.onRequestClose && viewerState.onRequestClose()) return;
            closeImageViewer();
        }

        function stepImageViewer(offset) {
            if (!viewerState.open || viewerState.busy) return;
            const count = viewerState.items.length;
            if (count < 2) return;
            viewerState.index = (viewerState.index + offset + count) % count;
            showViewerImage(viewerState.index, false);
            if (viewerState.onStep) viewerState.onStep(viewerState.index);
        }

        // Keyboard controls for the viewer (the carousel skips keys while
        // the viewer is open, so Escape and the arrow keys act only here).
        document.addEventListener('keydown', (e) => {
            if (!viewerState.open) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                requestCloseImageViewer();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                stepImageViewer(1);
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                stepImageViewer(-1);
            }
        });

        /* ========== Published gallery content (Supabase public read) ========== */
        // These two values are PUBLIC by design (publishable key) - the row
        // level security policy on the table limits this key to reading
        // published rows only. All writes go through protected server functions.
        const KD_SUPABASE = {
            url: 'https://jafeokzowtmgcbbnnfls.supabase.co',
            anon: 'sb_publishable_oa2my3vXMLln33z0v9NZ3w_8XdMYoUX'
        };
        window.KD_CLASSES = classesData;

        // Merge published descriptions/uploads into the galleries once.
        // Any failure (offline, hosting without functions, misconfig) leaves
        // the bundled gallery exactly as it is today.
        (async function loadPublishedContent() {
            if (!KD_SUPABASE.url || !KD_SUPABASE.anon) return;
            let rows;
            try {
                let res = await fetch(
                    KD_SUPABASE.url + '/rest/v1/gallery_images?published=eq.true&select=src,subject,class_key,description&order=created_at.asc',
                    { headers: { apikey: KD_SUPABASE.anon, Authorization: 'Bearer ' + KD_SUPABASE.anon } }
                );
                if (!res.ok) {
                    // Retry with the key only in the apikey header (setup dependent)
                    res = await fetch(
                        KD_SUPABASE.url + '/rest/v1/gallery_images?published=eq.true&select=src,subject,class_key,description&order=created_at.asc',
                        { headers: { apikey: KD_SUPABASE.anon } }
                    );
                }
                if (!res.ok) return;
                rows = await res.json();
            } catch (err) {
                return; // offline / blocked - bundled gallery remains in place
            }

            let touched = false;
            rows.forEach(row => {
                if (!row || !row.src) return;
                const srcKey = String(row.src).split('?')[0];
                // Find the bundled item by src in any class (class may have been
                // moved in the dashboard; descriptions bind to the photo itself.
                // The query part of upload URLs is only cache-busting.)
                let existing = null;
                Object.keys(classesData).forEach(key => {
                    if (existing) return;
                    existing = (classesData[key] || []).find(item => String(item.src).split('?')[0] === srcKey);
                });
                if (existing) {
                    existing.description = row.description || '';
                    existing.src = row.src; // keep the cache-busted URL live
                    touched = true;
                } else if (/^https?:\/\//i.test(row.src)) {
                    // Uploaded images come from Supabase Storage and are additive
                    const targetKey = classesData[row.class_key] ? row.class_key : 'class-10';
                    classesData[targetKey].push({
                        src: row.src,
                        subject: row.subject || 'Photos',
                        description: row.description || ''
                    });
                    touched = true;
                }
            });

            if (touched) {
                const activeTab = document.querySelector('.class-picker .category-tab.active');
                if (activeTab) selectClass(activeTab.dataset.classKey);
            }
        })();

        /* ========== Hero brand reveal (school subtitle + logo + KAUSHALYA DARSHINI) ==========
           Splits the wordmark into letters, staggers them from the middle of
           the text outward (Math.abs(index - middleIndex)), and starts the
           whole bloom once the variable fonts are ready and the site loader
           has begun to fade. The school subtitle uses the exact same .hb-char
           spans/keyframes and the same centre-outward envelope (its middle
           letters lead, its outer letters share the logo/title edge delay). */
        (function initHeroBrandReveal() {
            const brand = document.getElementById('heroBrand');
            if (!brand) return;
            const glow = document.getElementById('heroBrandGlow');
            const logo = document.getElementById('heroBrandLogo');
            const words = Array.from(brand.querySelectorAll('.hero-brand__title .hb-word'));
            const subtitleWords = Array.from(brand.querySelectorAll('.hero-brand__subtitle .hb-word'));
            if (!glow || !logo || !words.length) return;

            // Hide the resting frame immediately so nothing flashes behind the loader.
            if (!REDUCED_MOTION) brand.classList.add('is-armed');

            // 1. Split each word into individual character spans.
            function splitWords(list, target) {
                list.forEach((wordEl) => {
                    const text = wordEl.dataset.text || wordEl.textContent.trim();
                    wordEl.textContent = '';
                    Array.from(text).forEach((ch) => {
                        if (ch === ' ') return;
                        const span = document.createElement('span');
                        span.className = 'hb-char';
                        span.textContent = ch;
                        wordEl.appendChild(span);
                        target.push(span);
                    });
                });
            }
            const letters = [];
            const subtitleLetters = [];
            splitWords(words, letters);
            splitWords(subtitleWords, subtitleLetters);
            if (!letters.length) return;

            // 2. Timing knobs live in the :root block at the top of style.css.
            const rootStyle = getComputedStyle(document.documentElement);
            const readMs = (name, fallback) => {
                const n = parseFloat(rootStyle.getPropertyValue(name));
                return Number.isFinite(n) && n > 0 ? n : fallback;
            };
            const stagger = readMs('--hero-reveal-stagger', 64);
            const logoDuration = readMs('--hero-logo-duration', 1300);

            // 3. Stagger by distance from the middle index: the two middle
            //    letters lead, the outer letters (and logo) trail.
            const middleIndex = (letters.length - 1) / 2;
            let maxSteps = 0;
            letters.forEach((span, index) => {
                const steps = Math.abs(index - middleIndex);
                maxSteps = Math.max(maxSteps, steps);
                span.style.setProperty('--hb-delay', Math.round(steps * stagger) + 'ms');
            });

            // Logo + feathered mask trail the edge letters so all three stay in sync.
            const edgeDelay = Math.round(maxSteps * stagger);
            const maskDuration = edgeDelay + 520;
            brand.style.setProperty('--hb-logo-delay', edgeDelay + 'ms');
            brand.style.setProperty('--hb-mask-duration', maskDuration + 'ms');
            brand.style.setProperty('--hero-logo-duration', logoDuration + 'ms');

            // 3b. School subtitle: same centre-outward logic, mapped onto the
            //     existing edgeDelay envelope so its centre starts with the main
            //     wordmark and its outer letters (and total reveal time) match
            //     the title/logo edges exactly.
            if (subtitleLetters.length) {
                const subMiddle = (subtitleLetters.length - 1) / 2;
                let subMaxSteps = 0;
                subtitleLetters.forEach((span, index) => {
                    subMaxSteps = Math.max(subMaxSteps, Math.abs(index - subMiddle));
                });
                subtitleLetters.forEach((span, index) => {
                    const steps = Math.abs(index - subMiddle);
                    const delay = subMaxSteps > 0 ? Math.round((steps / subMaxSteps) * edgeDelay) : 0;
                    span.style.setProperty('--hb-delay', delay + 'ms');
                });
            }

            // 4. Play.
            let autoStarted = false;

            function playReveal() {
                brand.classList.remove('is-armed', 'is-revealing');
                // Force a style flush so adding the class starts every animation cleanly.
                void brand.offsetWidth;
                brand.classList.add('is-revealing');
            }

            // 5. Wait for the variable font (2.5s fallback) and the loader fade.
            const loader = document.getElementById('loader');
            const fontReady = (document.fonts && document.fonts.load)
                ? Promise.all([
                    document.fonts.load('900 1em "Orbitron"'),
                    document.fonts.load('700 1em "Orbitron"'),
                    document.fonts.load('400 1em "Orbitron"')
                ]).then(() => document.fonts.ready).catch(() => {})
                : Promise.resolve();
            const fontTimeout = new Promise((resolve) => setTimeout(resolve, 2500));
            const fontsSettled = Promise.race([fontReady, fontTimeout]);

            const loaderGone = () => {
                if (!loader) return true;
                if (loader.classList.contains('hidden')) return true;
                const cs = getComputedStyle(loader);
                return cs.display === 'none' || cs.visibility === 'hidden';
            };

            function startOnce() {
                if (autoStarted) return;
                autoStarted = true;
                if (REDUCED_MOTION) {
                    // Reduced motion: show the finished, crisp lockup immediately.
                    brand.classList.remove('is-armed');
                    return;
                }
                playReveal();
            }

            fontsSettled.then(() => {
                if (REDUCED_MOTION) {
                    startOnce();
                    return;
                }
                if (loaderGone()) {
                    // Loader already dismissed: start just after its 0.5s fade.
                    setTimeout(startOnce, 320);
                    return;
                }
                if (!loader) {
                    setTimeout(startOnce, 220);
                    return;
                }
                // The existing loader adds .hidden once it begins fading out.
                const observer = new MutationObserver(() => {
                    if (!loaderGone()) return;
                    observer.disconnect();
                    setTimeout(startOnce, 320);
                });
                observer.observe(loader, { attributes: true, attributeFilter: ['class', 'style'] });
            });
        })();

        /* ========== Scroll-linked brand docking ==========
           The hero brand fades/scales out and the compact brand link in the
           left navbar slot fades in once the brand has mostly scrolled under
           the sticky header (about 20% still peeking, the same point on every
           screen size). Scrolling back above that same line reverses it.

           Why this is scroll-position driven instead of an IntersectionObserver
           on .hero-brand: docking applies scale/translate to .hero-brand itself,
           which changed the observed geometry and made the observer undo at a
           different scroll position than it docked (worse on mobile with its
           taller stacked lockup). Measuring the brand's natural layout box and
           comparing it with scrollY keeps both directions symmetrical, cheap and
           flicker-free. */
        (function initBrandDock() {
            const header = document.getElementById('header');
            const heroBrand = document.getElementById('heroBrand');
            const navBrand = document.getElementById('navBrand');
            if (!header || !heroBrand || !navBrand) return;

            const PEEK_RATIO = 0.2; // dock once only 20% of the lockup is left below the header
            const HYSTERESIS = 4;   // px buffer around the line prevents boundary flicker
            let docked = false;
            let dockY = Infinity;

            function setDocked(next) {
                next = !!next;
                if (next === docked) return;
                docked = next;
                header.classList.toggle('brand-docked', docked);
                heroBrand.classList.toggle('is-docked', docked);
                navBrand.setAttribute('aria-hidden', docked ? 'false' : 'true');
                if (docked) {
                    navBrand.removeAttribute('tabindex');
                } else {
                    navBrand.setAttribute('tabindex', '-1');
                }
            }

            // Natural document offset (offsetTop chain ignores CSS transforms,
            // so reading it is unaffected by the .is-docked scale/translate).
            function docTop(el) {
                let y = 0;
                while (el) {
                    y += el.offsetTop;
                    el = el.offsetParent;
                }
                return y;
            }

            function measure() {
                const headerH = header.offsetHeight || 0;
                const brandH = heroBrand.offsetHeight || 0;
                const brandBottom = docTop(heroBrand) + brandH;
                dockY = Math.max(0, brandBottom - headerH - brandH * PEEK_RATIO);
                applyDock(window.scrollY || window.pageYOffset || 0);
            }

            function applyDock(y) {
                const atTop = y <= 2;
                // Same line for down and up (apart from a tiny hysteresis px buffer).
                const shouldDock = !atTop && (
                    docked ? y >= dockY - HYSTERESIS : y >= dockY + HYSTERESIS
                );
                setDocked(shouldDock);
            }

            // One rAF-throttled, passive scroll listener for the dock state.
            let ticking = false;
            window.addEventListener('scroll', () => {
                if (ticking) return;
                ticking = true;
                requestAnimationFrame(() => {
                    ticking = false;
                    applyDock(window.scrollY || window.pageYOffset || 0);
                });
            }, { passive: true });

            // Re-measure when responsive layout or web fonts can change the
            // header / lockup height (mobile address-bar resize included).
            let resizeTimer = 0;
            window.addEventListener('resize', () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(measure, 120);
            });
            window.addEventListener('load', measure);
            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(measure).catch(() => {});
            }
            if ('ResizeObserver' in window) {
                const sizeObserver = new ResizeObserver(measure);
                sizeObserver.observe(header);
                sizeObserver.observe(heroBrand);
            }

            measure();

            navBrand.addEventListener('click', (event) => {
                const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
                const onHomePage = page === '' || page === 'index.html' || page === 'obsidian.html' || page === 'classic.html';
                if (!onHomePage) return; // subpage: let the brand link load the home page normally

                event.preventDefault();
                if (document.getElementById('navMenu')?.classList.contains('active')) {
                    document.getElementById('menuToggle')?.click();
                }
                // History-aware Home navigation: pushes a Home entry when the
                // visitor is on a class/gallery/other section, and smooth-scrolls
                // to the top without duplicating history when already home.
                kdNavigateToSection('home');
            });
        })();

        /* ========== In-app browser history (Back / Forward layers) ==========
           Stack created as the visitor drills down:
             Home -> Classes section -> Class page -> Subject gallery (when
             present) -> Image viewer -> Zoom
           Every layer is a real history entry. popstate restores the matching
           UI, so Android / iOS / desktop Back closes one layer at a time
           instead of leaving the site. A single guard entry on the initial
           Home page keeps an accidental first Back from exiting the site. */
        (function initKdHistory() {
            if (!window.history || !history.pushState) return;
            if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

            const baseHref = window.location.pathname + window.location.search;
            const baseHomeState = { kd: true, view: 'home', base: true };
            const CLASS_FALLBACK = 'class-10';

            let applying = false;
            let toastEl = null;
            let toastTimer = 0;

            /* ---------- URLs ---------- */
            function encodeSeg(value) {
                return encodeURIComponent(String(value == null ? '' : value));
            }

            function urlForState(state) {
                if (!state) return baseHref;
                if (state.view === 'classes') return baseHref + '#classes';
                if (state.view === 'class') return baseHref + '#classes/' + encodeSeg(state.classKey);
                if (state.view === 'subject') {
                    return baseHref + '#classes/' + encodeSeg(state.classKey) + '/subject/' + encodeSeg(state.subject || '');
                }
                if (state.view === 'viewer' || state.view === 'zoom') {
                    const photo = Number(state.index || 0) + 1;
                    if (state.source === 'featured') return baseHref + '#home/photo/' + photo;
                    if (state.source === 'subject' && state.subject) {
                        return baseHref + '#classes/' + encodeSeg(state.classKey) + '/subject/' + encodeSeg(state.subject) + '/photo/' + photo;
                    }
                    return baseHref + '#classes/' + encodeSeg(state.classKey) + '/photo/' + photo;
                }
                if (state.view === 'section' && state.section === 'about') return baseHref + '#about';
                if (state.view === 'section' && state.section === 'home') return baseHref + '#home';
                return baseHref;
            }

            function hashOf(url) {
                const i = String(url).indexOf('#');
                return i >= 0 ? String(url).slice(i) : '';
            }

            function safePush(state, url) {
                const target = url || urlForState(state);
                try {
                    history.pushState(state, '', target);
                } catch (err) {
                    try { history.pushState(state, '', hashOf(target) || baseHref); } catch (e) { /* history unavailable */ }
                }
            }

            function safeReplace(state, url) {
                const target = url || urlForState(state);
                try {
                    history.replaceState(state, '', target);
                } catch (err) {
                    try { history.replaceState(state, '', hashOf(target) || baseHref); } catch (e) { /* history unavailable */ }
                }
            }

            function currentState() {
                const s = history.state;
                return (s && s.kd) ? s : null;
            }

            function isHomeState(state) {
                return !!state && (state.view === 'home' || (state.view === 'section' && state.section === 'home'));
            }

            /* ---------- Scrolling ---------- */
            function headerHeight() {
                const header = document.getElementById('header');
                return header ? header.offsetHeight : 0;
            }

            function targetY(sectionId) {
                if (!sectionId || sectionId === 'home') return 0;
                const section = document.getElementById(sectionId);
                if (!section) return 0;
                const top = section.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
                return Math.max(0, top - headerHeight());
            }

            function jumpTo(sectionId) {
                window.scrollTo(0, targetY(sectionId));
                if (typeof updateActiveNav === 'function') updateActiveNav();
            }

            function smoothTo(sectionId) {
                window.scrollTo({
                    top: targetY(sectionId),
                    behavior: REDUCED_MOTION ? 'auto' : 'smooth'
                });
            }

            // True while the Classes section top is parked just under the sticky
            // header (visitor is already looking at the gallery area).
            function nearClassesTop() {
                const classes = document.getElementById('classes');
                if (!classes) return false;
                const top = classes.getBoundingClientRect().top;
                return top <= headerHeight() + 24 && top >= headerHeight() - 160;
            }

            /* ---------- Exit guard toast ---------- */
            function showExitToast() {
                if (!toastEl) {
                    toastEl = document.createElement('div');
                    toastEl.className = 'kd-history-toast';
                    toastEl.setAttribute('role', 'status');
                    toastEl.setAttribute('aria-live', 'polite');
                    toastEl.textContent = 'Press Back again to exit';
                    document.body.appendChild(toastEl);
                }
                toastEl.classList.add('show');
                clearTimeout(toastTimer);
                toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
            }

            /* ---------- Layer helpers ---------- */
            function classState(key) {
                return { kd: true, view: 'class', classKey: key || CLASS_FALLBACK };
            }

            function classesState(key) {
                return { kd: true, view: 'classes', section: 'classes', classKey: key || CLASS_FALLBACK };
            }

            function viewerStateFromRoute(state) {
                return Object.assign({ kd: true, view: 'viewer' }, state);
            }

            function ensureClassView(state) {
                const key = (state && state.classKey) || activeClassKey;
                if (activeClassKey !== key) selectClass(key);
                return key;
            }

            function featuredItems() {
                return portfolioData.map(data => ({ src: data.image, subject: data.title }));
            }

            function openViewerFromHistoryState(state) {
                let items;
                let meta;
                let index = Math.max(0, Number(state.index) || 0);

                if (state.source === 'featured') {
                    items = featuredItems();
                    meta = { source: 'featured' };
                } else {
                    const key = state.classKey || activeClassKey;
                    items = classesData[key] || [];
                    meta = {
                        source: state.source === 'subject' ? 'subject' : 'gallery',
                        classKey: key,
                        subject: state.subject || null
                    };
                }

                if (!items.length) return false;
                index = Math.min(index, items.length - 1);
                openImageViewer(items, index, meta);
                return true;
            }

            /* ---------- Restore a history state (Back / Forward / initial) ---------- */
            function applyHistoryState(target, opts) {
                opts = opts || {};
                const state = (target && target.kd) ? target : baseHomeState;
                const targetIsViewer = state.view === 'viewer' || state.view === 'zoom';
                const viewerActive = viewerState.open && !viewerState.closing;
                // Closing the viewer must keep the exact gallery scroll position.
                // Coming from Home/About/another section scrolls Classes back into view.
                const cameFromViewer = !targetIsViewer && viewerActive;

                applying = true;
                try {
                    if (!targetIsViewer && viewerActive) {
                        // Let the viewer capture its thumbnail rect before any
                        // gallery re-render happens underneath.
                        closeImageViewer();
                    }

                    if (targetIsViewer) {
                        if (state.source !== 'featured') {
                            const key = state.classKey || activeClassKey;
                            if (activeClassKey !== key) selectClass(key);
                        }

                        if (opts.initial && state.source !== 'featured') jumpTo('classes');

                        if (viewerActive) {
                            if (state.view === 'viewer') {
                                // Back out of the zoom layer: reset zoom, keep the viewer open.
                                if (viewerState.isZoomed && viewerState.isZoomed() && viewerState.resetZoomAnimated) {
                                    viewerState.resetZoomAnimated();
                                }
                            } else if (state.view === 'zoom' && state.zoom && viewerState.applyZoom) {
                                // Forward back into the zoom layer.
                                viewerState.applyZoom(state.zoom);
                            }
                        } else {
                            openViewerFromHistoryState(state);
                        }
                    } else if (state.view === 'classes') {
                        ensureClassView(state);
                        jumpTo('classes');
                    } else if (state.view === 'class') {
                        ensureClassView(state);
                        if (opts.initial || (!cameFromViewer && !nearClassesTop())) jumpTo('classes');
                    } else if (state.view === 'subject') {
                        ensureClassView(state);
                        // Optional subject-gallery layer (used when a subject view
                        // exists); falls back to the class gallery above.
                        if (typeof window.kdShowSubjectGallery === 'function') {
                            window.kdShowSubjectGallery(state.classKey, state.subject);
                        }
                        if (opts.initial || (!cameFromViewer && !nearClassesTop())) jumpTo('classes');
                    } else if (state.view === 'section' && state.section === 'about') {
                        jumpTo('about');
                    } else {
                        // Home variants: base (bottom of stack), guard, or #home.
                        jumpTo('home');
                    }
                } finally {
                    applying = false;
                }

                // Reaching the bottom base Home pops the guard entry. Warn that
                // the next Back will actually leave the site.
                if (opts.pop && state.base) showExitToast();

                setTimeout(() => {
                    if (typeof updateActiveNav === 'function') updateActiveNav();
                }, 0);
            }

            /* ---------- Push layers from UI actions ---------- */
            function onClassSelected(key, previousKey, changed) {
                if (applying || !changed) return;
                const cur = currentState();
                if (cur && (cur.view === 'viewer' || cur.view === 'zoom')) return;

                const nextClass = classState(key);
                const nextUrl = urlForState(nextClass);

                if (cur && (cur.view === 'classes' || cur.view === 'class' || cur.view === 'subject')) {
                    safePush(nextClass, nextUrl);
                } else {
                    // Manual scroll into Classes then tapping a tab: create the
                    // missing parent Classes entry so Back returns there first.
                    safePush(classesState(previousKey || CLASS_FALLBACK), baseHref + '#classes');
                    safePush(nextClass, nextUrl);
                }
            }

            function navigateSection(sectionId) {
                if (viewerState.open) return;
                const id = (sectionId === 'classes' || sectionId === 'about') ? sectionId : 'home';
                const cur = currentState();

                if (id === 'home') {
                    if (cur && isHomeState(cur)) {
                        smoothTo('home');
                        return;
                    }
                    const next = { kd: true, view: 'section', section: 'home' };
                    safePush(next, baseHref + '#home');
                    smoothTo('home');
                    return;
                }

                if (id === 'about') {
                    if (!(cur && cur.view === 'section' && cur.section === 'about')) {
                        const next = { kd: true, view: 'section', section: 'about' };
                        safePush(next, baseHref + '#about');
                    }
                    smoothTo('about');
                    return;
                }

                // Classes section
                const nextClasses = classesState(activeClassKey);
                if (cur && cur.view === 'classes') {
                    if (cur.classKey !== activeClassKey) safeReplace(nextClasses, baseHref + '#classes');
                } else if (cur && (cur.view === 'class' || cur.view === 'subject')) {
                    // The Classes nav is the parent of a class page: collapse this
                    // step instead of leaving a visually identical duplicate entry.
                    safeReplace(nextClasses, baseHref + '#classes');
                } else {
                    safePush(nextClasses, baseHref + '#classes');
                }
                smoothTo('classes');
            }

            /* ---------- Viewer / zoom hooks ---------- */
            viewerState.onOpen = function onViewerOpen(meta, index) {
                if (applying) return;
                const cur = currentState();
                const source = (meta && meta.source) || 'gallery';
                const classKey = (meta && meta.classKey) || activeClassKey;
                const subject = (meta && meta.subject) || null;

                if (source !== 'featured') {
                    const nextClass = classState(classKey);
                    const classUrl = urlForState(nextClass);

                    if (!cur || cur.view === 'home' || (cur.view === 'section')) {
                        safePush(classesState(activeClassKey), baseHref + '#classes');
                        safePush(nextClass, classUrl);
                    } else if (cur.view === 'classes') {
                        safePush(nextClass, classUrl);
                    } else if (cur.view === 'class' && cur.classKey !== classKey) {
                        safePush(nextClass, classUrl);
                    } else if (cur.view === 'subject' && cur.classKey !== classKey) {
                        safePush(classesState(activeClassKey), baseHref + '#classes');
                        safePush(nextClass, classUrl);
                    }
                }

                const nextViewer = {
                    kd: true,
                    view: 'viewer',
                    source: source === 'featured' ? 'featured' : (source === 'subject' ? 'subject' : 'gallery'),
                    classKey: source === 'featured' ? null : classKey,
                    subject: source === 'featured' ? null : subject,
                    index: Number(index) || 0
                };
                safePush(nextViewer, urlForState(nextViewer));
            };

            viewerState.onStep = function onViewerStep(index) {
                if (applying) return;
                const cur = history.state;
                if (!cur || !cur.kd || (cur.view !== 'viewer' && cur.view !== 'zoom')) return;
                const currentItem = viewerState.items[Number(index) || 0];
                const next = Object.assign({}, cur, {
                    index: Number(index) || 0,
                    subject: cur.source === 'featured' ? null : (currentItem ? currentItem.subject : cur.subject)
                });
                // Replace, never push: swiping between photos is not a new layer.
                safeReplace(next, urlForState(next));
            };

            viewerState.onRequestClose = function onViewerCloseRequest() {
                if (applying) return false;
                const cur = currentState();
                if (cur && (cur.view === 'viewer' || cur.view === 'zoom')) {
                    // Zoom layer + viewer layer both need to be popped so the
                    // close button / Escape leave history in the gallery state.
                    history.go(cur.view === 'zoom' ? -2 : -1);
                    return true;
                }
                return false;
            };

            viewerState.onZoomChange = function onViewerZoomChange(zoomed, payload) {
                if (applying || !viewerState.open) return;
                const cur = currentState();
                if (!cur || (cur.view !== 'viewer' && cur.view !== 'zoom')) return;

                if (zoomed) {
                    if (cur.view === 'viewer') {
                        const next = Object.assign({}, cur, { view: 'zoom', zoom: payload });
                        safePush(next, urlForState(next));
                    } else {
                        const next = Object.assign({}, cur, { zoom: payload });
                        safeReplace(next, urlForState(next));
                    }
                } else if (cur.view === 'zoom') {
                    // Manual zoom-out (double-tap / pinch out) removes the zoom layer.
                    history.back();
                }
            };

            /* ---------- Browser Back / Forward ---------- */
            window.addEventListener('popstate', (event) => {
                const state = event.state;
                if (!state || !state.kd) {
                    applyHistoryState(baseHomeState, { pop: true });
                    return;
                }
                applyHistoryState(state, { pop: true });
            });

            /* ---------- Initial URL parsing (deep links / refresh / share) ---------- */
            function parseRoute() {
                const rawHash = (window.location.hash || '').replace(/^#\/?/, '');
                if (!rawHash) return { kind: 'home' };

                const seg = rawHash.split('/').map(part => {
                    try { return decodeURIComponent(part); } catch (err) { return part; }
                });
                const first = seg[0];

                if (first === 'home') {
                    if (seg[1] === 'photo' && seg[2]) {
                        const index = Math.max(0, (parseInt(seg[2], 10) || 1) - 1);
                        return { kind: 'viewer', state: { kd: true, view: 'viewer', source: 'featured', index: index } };
                    }
                    return { kind: 'home-section' };
                }

                if (first === 'about') return { kind: 'about' };

                if (first === 'classes') {
                    if (!seg[1]) return { kind: 'classes' };
                    const classKey = seg[1];
                    if (!classesData[classKey]) return { kind: 'classes' };

                    if (seg[2] === 'photo' && seg[3]) {
                        const index = Math.max(0, (parseInt(seg[3], 10) || 1) - 1);
                        return { kind: 'viewer', state: { kd: true, view: 'viewer', source: 'gallery', classKey: classKey, subject: null, index: index } };
                    }

                    if (seg[2] === 'subject' && seg[3]) {
                        const subject = seg[3];
                        if (seg[4] === 'photo' && seg[5]) {
                            const index = Math.max(0, (parseInt(seg[5], 10) || 1) - 1);
                            return { kind: 'viewer', state: { kd: true, view: 'viewer', source: 'subject', classKey: classKey, subject: subject, index: index } };
                        }
                        return { kind: 'subject', state: { kd: true, view: 'subject', classKey: classKey, subject: subject } };
                    }

                    return { kind: 'class', state: { kd: true, view: 'class', classKey: classKey } };
                }

                return { kind: 'home' };
            }

            function bootHistory() {
                const route = parseRoute();
                let initialApply = null;

                // Always begin from a clean Home entry (strip the deep-link hash
                // without leaving the page); the layers below are then layered
                // on top so Back always follows the hierarchy.
                safeReplace(baseHomeState, baseHref);

                if (route.kind === 'home') {
                    const guard = { kd: true, view: 'home', guard: true };
                    safePush(guard, baseHref);
                    initialApply = guard;
                } else if (route.kind === 'home-section') {
                    const st = { kd: true, view: 'section', section: 'home' };
                    safePush(st, baseHref + '#home');
                    initialApply = st;
                } else if (route.kind === 'about') {
                    const st = { kd: true, view: 'section', section: 'about' };
                    safePush(st, baseHref + '#about');
                    initialApply = st;
                } else if (route.kind === 'classes') {
                    const st = classesState(CLASS_FALLBACK);
                    safePush(st, baseHref + '#classes');
                    initialApply = st;
                } else if (route.kind === 'class') {
                    safePush(classesState(CLASS_FALLBACK), baseHref + '#classes');
                    safePush(route.state, urlForState(route.state));
                    initialApply = route.state;
                } else if (route.kind === 'subject') {
                    const key = route.state.classKey || CLASS_FALLBACK;
                    safePush(classesState(CLASS_FALLBACK), baseHref + '#classes');
                    safePush(classState(key), baseHref + '#classes/' + encodeSeg(key));
                    safePush(route.state, urlForState(route.state));
                    initialApply = route.state;
                } else if (route.kind === 'viewer') {
                    const st = viewerStateFromRoute(route.state);
                    if (st.source === 'featured') {
                        safePush(st, urlForState(st));
                    } else {
                        const key = st.classKey || CLASS_FALLBACK;
                        safePush(classesState(CLASS_FALLBACK), baseHref + '#classes');
                        safePush(classState(key), baseHref + '#classes/' + encodeSeg(key));
                        safePush(st, urlForState(st));
                    }
                    initialApply = st;
                }

                applyHistoryState(initialApply || baseHomeState, { initial: true });
            }

            window.KD_NAV = {
                navigateSection: navigateSection,
                onClassSelected: onClassSelected
            };
            // Carousel "Explore" buttons call scrollToSection('classes') inline;
            // route those through the history-aware navigation too.
            window.scrollToSection = kdNavigateToSection;

            bootHistory();
        })();

        /* ========== Theme switcher dropdown (desktop) ==========
           Mobile uses the Themes links inside the existing nav drawer.
           The links are ordinary page links, so each theme is fully isolated. */
        (function initThemeSwitcher() {
            const switcher = document.getElementById('themeSwitcher');
            const toggle = document.getElementById('themeMenuToggle');
            if (!switcher || !toggle) return;

            function setOpen(open) {
                switcher.classList.toggle('open', open);
                toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            }

            toggle.addEventListener('click', (event) => {
                event.stopPropagation();
                setOpen(!switcher.classList.contains('open'));
            });

            document.addEventListener('click', (event) => {
                if (switcher.classList.contains('open') && !switcher.contains(event.target)) {
                    setOpen(false);
                }
            });

            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && switcher.classList.contains('open')) {
                    setOpen(false);
                    toggle.focus();
                }
            });

            // Close the dropdown before the header switches to the mobile layout.
            window.addEventListener('resize', () => {
                if (window.innerWidth <= 768) setOpen(false);
            });
        })();

        /* ========== Obsidian Dark : lightweight canvas particles ==========
           Only runs on obsidian.html (canvas #obsidianParticles). Tiny white and
           gold particles drift slowly behind the content and are nudged gently
           away from the pointer / finger. Canvas never receives pointer events. */
        (function initObsidianParticles() {
            const canvas = document.getElementById('obsidianParticles');
            if (!canvas || !canvas.getContext) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const pointer = { x: -9999, y: -9999, active: false };
            let width = 0;
            let height = 0;
            let particles = [];
            let rafId = 0;

            function makeParticle() {
                const gold = Math.random() < 0.42;
                return {
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: 0.7 + Math.random() * 1.1,
                    vx: (Math.random() - 0.5) * 0.16,
                    vy: (Math.random() - 0.5) * 0.16 - 0.025,
                    alpha: 0.18 + Math.random() * 0.32,
                    phase: Math.random() * Math.PI * 2,
                    color: gold ? '212, 175, 55' : '255, 255, 255'
                };
            }

            function particleCount() {
                return Math.round(Math.min(64, Math.max(26, (width * height) / 18000)));
            }

            function seed() {
                const target = particleCount();
                const kept = particles.slice(0, target).map(p => {
                    p.x = Math.min(Math.max(p.x, 0), width);
                    p.y = Math.min(Math.max(p.y, 0), height);
                    return p;
                });
                while (kept.length < target) kept.push(makeParticle());
                particles = kept;
            }

            function resize() {
                width = window.innerWidth;
                height = window.innerHeight;
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                canvas.width = Math.round(width * dpr);
                canvas.height = Math.round(height * dpr);
                canvas.style.width = width + 'px';
                canvas.style.height = height + 'px';
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                seed();
                if (reduceMotion) draw(0);
            }

            function draw(time) {
                ctx.clearRect(0, 0, width, height);
                const radius = 150;
                for (let i = 0; i < particles.length; i++) {
                    const p = particles[i];
                    if (!reduceMotion) {
                        // Slow drift.
                        p.x += p.vx;
                        p.y += p.vy;

                        // Gentle reaction to mouse / touch movement.
                        if (pointer.active) {
                            const dx = p.x - pointer.x;
                            const dy = p.y - pointer.y;
                            const dist2 = dx * dx + dy * dy;
                            if (dist2 > 0.01 && dist2 < radius * radius) {
                                const dist = Math.sqrt(dist2);
                                const push = (1 - dist / radius) * 0.55;
                                p.x += (dx / dist) * push;
                                p.y += (dy / dist) * push;
                            }
                        }

                        // Wrap softly around the viewport edges.
                        if (p.x < -8) p.x = width + 8;
                        else if (p.x > width + 8) p.x = -8;
                        if (p.y < -8) p.y = height + 8;
                        else if (p.y > height + 8) p.y = -8;
                    }

                    const twinkle = reduceMotion ? 1 : 0.72 + 0.28 * Math.sin(time * 0.0012 + p.phase);
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(' + p.color + ', ' + (p.alpha * twinkle).toFixed(3) + ')';
                    ctx.fill();
                }
            }

            function loop(time) {
                draw(time || 0);
                rafId = window.requestAnimationFrame(loop);
            }

            function start() {
                if (rafId || reduceMotion) return;
                rafId = window.requestAnimationFrame(loop);
            }

            function stop() {
                if (!rafId) return;
                window.cancelAnimationFrame(rafId);
                rafId = 0;
            }

            resize();
            window.addEventListener('resize', resize, { passive: true });

            if (!reduceMotion) {
                start();

                window.addEventListener('pointermove', (event) => {
                    pointer.x = event.clientX;
                    pointer.y = event.clientY;
                    pointer.active = true;
                }, { passive: true });

                window.addEventListener('touchmove', (event) => {
                    const touch = event.touches && event.touches[0];
                    if (!touch) return;
                    pointer.x = touch.clientX;
                    pointer.y = touch.clientY;
                    pointer.active = true;
                }, { passive: true });

                window.addEventListener('touchend', () => { pointer.active = false; }, { passive: true });
                window.addEventListener('touchcancel', () => { pointer.active = false; }, { passive: true });
                document.addEventListener('mouseleave', () => { pointer.active = false; });

                document.addEventListener('visibilitychange', () => {
                    if (document.hidden) stop();
                    else start();
                });
            }
        })();
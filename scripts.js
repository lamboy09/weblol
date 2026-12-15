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

        // Scroll to section function
        function scrollToSection(sectionId) {
            const section = document.getElementById(sectionId);
            const header = document.getElementById('header');
            if (section) {
                const headerHeight = header.offsetHeight;
                const targetPosition = section.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: REDUCED_MOTION ? 'auto' : 'smooth'
                });
            }
        }

        // Initialize particles for philosophy section
        function initParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 15;
            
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
            openImageViewer(viewerItems, index);
        }
        const carousel = document.getElementById('carousel');
        const indicatorsContainer = document.getElementById('indicators');

        function createCarouselItem(data, index) {
            const item = document.createElement('div');
            item.className = 'carousel-item';
            item.dataset.index = index;
            
            item.innerHTML = `
                <div class="card">
                    <div class="card-number">${String(data.id).padStart(2, '0')}</div>
                    <div class="card-image">
                        <img src="${data.image}" alt="${data.title}" decoding="async">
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

        function initCarousel() {
            // Create carousel items
            portfolioData.forEach((data, index) => {
                const item = createCarouselItem(data, index);
                carousel.appendChild(item);
                
                // Create indicator
                const indicator = document.createElement('div');
                indicator.className = 'indicator';
                if (index === 0) indicator.classList.add('active');
                indicator.dataset.index = index;
                indicator.addEventListener('click', () => goToSlide(index));
                indicatorsContainer.appendChild(indicator);
            });
            
            updateCarousel();
        }

        function updateCarousel() {
            const items = document.querySelectorAll('.carousel-item');
            const indicators = document.querySelectorAll('.indicator');
            const totalItems = items.length;
            const isMobile = window.innerWidth <= 768;
            const isTablet = window.innerWidth <= 1024;
            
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
                
                // Reset transform
                item.style.transform = '';
                item.style.opacity = '';
                item.style.zIndex = '';
                item.style.transition = REDUCED_MOTION ? 'none' : 'all 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)';
                
                // Adjust spacing based on screen size
                let spacing1 = 400;
                let spacing2 = 600;
                let spacing3 = 750;
                const isCompact = window.innerWidth <= 380;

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
            
            // Update indicators
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentIndex);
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
        function preloadNeighbours() {
            const count = portfolioData.length;
            [-1, 1].forEach(offset => {
                const item = portfolioData[(currentIndex + offset + count) % count];
                if (item) {
                    const img = new Image();
                    img.decoding = 'async';
                    img.src = item.image;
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

        // Continuous auto-rotation of the featured carousel (infinite loop).
        // The interval is always cleared before being replaced, so only ONE
        // automatic timer can ever be active.
        const AUTO_ROTATE_MS = 3500; // automatic advance roughly every 3.5s

        function startAutoRotate() {
            if (autoRotateTimer !== null) clearInterval(autoRotateTimer);
            autoRotateTimer = setInterval(() => nextSlide(false), AUTO_ROTATE_MS);
        }

        function stopAutoRotate() {
            if (autoRotateTimer !== null) {
                clearInterval(autoRotateTimer);
                autoRotateTimer = null;
            }
        }

        let autoRotateTimer = null;
        startAutoRotate();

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
            'class-4': [],
            'class-5': [],
            'class-6': [],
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
            'class-9': [],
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
                tab.addEventListener('click', () => selectClass(key));
                classPicker.appendChild(tab);
            });

            selectClass('class-10');
        }

        function selectClass(key) {
            document.querySelectorAll('.class-picker .category-tab').forEach(tab => {
                tab.classList.toggle('active', tab.dataset.classKey === key);
            });
            const caption = document.getElementById('galleryCaption');
            if (caption) {
                caption.textContent = classHeadingLabel(key);
            }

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
                return;
            }

            items.forEach((item, index) => {
                const figure = document.createElement('figure');
                figure.className = 'gallery-item';
                figure.innerHTML = `
                    <img src="${item.src}" alt="${item.subject} activity" loading="lazy" decoding="async">
                    <figcaption>${item.subject}</figcaption>
                `;
                // Click to expand in the image viewer
                figure.addEventListener('click', () => openImageViewer(items, index));
                galleryGrid.appendChild(figure);
            });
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
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });

        // Smooth scrolling and active navigation
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    const startY = window.scrollY;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: REDUCED_MOTION ? 'auto' : 'smooth'
                    });

                    // Fallback: if the smooth scroll never starts (suspended
                    // rendering contexts), jump instantly so navigation always lands
                    setTimeout(() => {
                        if (Math.abs(window.scrollY - startY) < 0.5) {
                            window.scrollTo(0, targetPosition);
                        }
                    }, 150);
                    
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

        window.addEventListener('scroll', updateActiveNav, { passive: true });

        // Loading screen
        window.addEventListener('load', () => {
            setTimeout(() => {
                const loader = document.getElementById('loader');
                loader.classList.add('hidden');
            }, 1500);
        });

        // Add parallax effect to the hero carousel (scoped so it cannot
        // overlap the sections that follow the hero)
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.hero .carousel-container');
            if (parallax) {
                parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        }, { passive: true });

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
            open: false,
            busy: false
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

            viewerState.closeBtn.addEventListener('click', closeImageViewer);
            viewerState.prevBtn.addEventListener('click', () => stepImageViewer(-1));
            viewerState.nextBtn.addEventListener('click', () => stepImageViewer(1));

            // Horizontal swipes navigate the gallery; vertical swipes are left alone
            let swipeStartX = 0;
            let swipeStartY = 0;
            let swipeTracking = false;

            viewerState.stage.addEventListener('touchstart', (e) => {
                if (e.touches.length !== 1) return;
                swipeStartX = e.touches[0].clientX;
                swipeStartY = e.touches[0].clientY;
                swipeTracking = true;
            }, { passive: true });

            viewerState.stage.addEventListener('touchend', (e) => {
                if (!swipeTracking) return;
                swipeTracking = false;
                const touch = e.changedTouches[0];
                if (!touch) return;
                const dx = touch.clientX - swipeStartX;
                const dy = touch.clientY - swipeStartY;
                if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                    stepImageViewer(dx < 0 ? 1 : -1);
                }
            }, { passive: true });

            viewerState.stage.addEventListener('touchcancel', () => {
                swipeTracking = false;
            }, { passive: true });
        }

        // Find the currently displayed gallery thumbnail so the open/close
        // animation can connect the viewer to its original position.
        function thumbRectFor(viewerIndex) {
            const item = viewerState.items[viewerIndex];
            if (!item || !item.src) return null;
            let img = document.querySelector('#galleryGrid .gallery-item img[src="' + item.src + '"]');
            // Featured photos connect back to their carousel card instead
            if (!img) img = document.querySelector('#carousel .card-image img[src="' + item.src + '"]');
            return img ? img.getBoundingClientRect() : null;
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

        function openImageViewer(items, index) {
            if (viewerState.open || viewerState.busy) return;
            if (!items || !items.length) return;

            ensureImageViewer();
            viewerState.items = items;
            viewerState.open = true;
            viewerState.busy = true;

            document.body.classList.add('viewer-open');
            // Suspend the featured carousel's automatic advancement behind the
            // viewer. The current slide is kept exactly where it is.
            pauseAutoRotate();
            viewerState.overlay.classList.add('open');
            showViewerImage(index, true);

            setTimeout(() => {
                viewerState.overlay.classList.add('in');
            }, 40);

            setTimeout(() => { viewerState.busy = false; }, VIEWER_FADE_MS + 60);
            viewerState.closeBtn.focus({ preventScroll: true });
        }

        function closeImageViewer() {
            if (!viewerState.open || viewerState.busy) return;
            viewerState.busy = true;

            const img = viewerState.img;
            const shrinkBack = () => {
                viewerState.overlay.classList.remove('in');
                setTimeout(() => {
                    viewerState.overlay.classList.remove('open');
                    document.body.classList.remove('viewer-open');
                    viewerState.open = false;
                    viewerState.busy = false;
                    img.removeAttribute('src');
                    img.style.transform = '';
                    img.style.opacity = '';
                    viewerState.closeBtn.blur();
                    // Resume automatic advancement, re-anchored from the close
                    // moment, without touching the slide the user left on.
                    startAutoRotate();
                }, REDUCED_MOTION ? 0 : VIEWER_FADE_MS + 40);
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
            setTimeout(shrinkBack, VIEWER_ZOOM_MS);
        }

        function stepImageViewer(offset) {
            if (!viewerState.open || viewerState.busy) return;
            const count = viewerState.items.length;
            if (count < 2) return;
            viewerState.index = (viewerState.index + offset + count) % count;
            showViewerImage(viewerState.index, false);
        }

        // Keyboard controls for the viewer (the carousel skips keys while
        // the viewer is open, so Escape and the arrow keys act only here).
        document.addEventListener('keydown', (e) => {
            if (!viewerState.open) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeImageViewer();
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
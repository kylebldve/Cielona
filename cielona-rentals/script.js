/**
 * ============================================================================
 * CIELONA RENTALS — LUXURY BOUTIQUE MASTER JAVASCRIPT
 *
 * Handles:
 *  1. Interactive Mouse-Controlled & Touch-Controlled Double-Door 3D Opening
 *  2. Sequential Letter-by-Letter Logo Reveal (C -> I -> E -> L -> O -> N -> A) with Pastel-Blue Stars
 *  3. Fail-Safe Skip Intro Functionality
 *  4. Minimalist Hero Dress Slideshow Surrounded by HD framee.jpg & Pastel-Blue Stars
 *  5. 7-Piece Collection Category Filtering (Top and Skirt Set Integrated)
 *  6. Model View Architecture with "MODEL VIEW — TO BE UPDATED" Fallback
 *  7. Expanded Studio Detail Modal with Large Display View
 *  8. Instagram Concierge & One-Click Inquiry Form Builder
 *  9. Sticky Navigation & Keyboard Accessibility (ESC Key)
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {

    /* ------------------------------------------------------------------------
       1. DOM ELEMENT REFERENCES
       ------------------------------------------------------------------------ */
    // Intro & Reveal Elements
    const doorIntro = document.getElementById("doorIntro");
    const brandIntro = document.getElementById("brandIntro");
    const mainWebsite = document.getElementById("mainWebsite");
    const openDoorsBtn = document.getElementById("openDoors");
    const skipIntroBtn = document.getElementById("skipIntro");
    const skipBrandBtn = document.getElementById("skipBrand");
    const doorLeft = document.getElementById("doorLeft");
    const doorRight = document.getElementById("doorRight");
    const doorHoldProgressFill = document.getElementById("doorHoldProgressFill");
    const doorHoldSubtext = document.getElementById("doorHoldSubtext");

    // Back to Top Elements
    const footerBackToTopBtn = document.getElementById("footerBackToTop");
    const backToTopFloatBtn = document.getElementById("backToTopBtn");

    // Header & Navigation
    const navbar = document.getElementById("navbar");
    const mobileToggle = document.getElementById("mobileToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const drawerClose = document.getElementById("drawerClose");
    const drawerBackdrop = document.getElementById("drawerBackdrop");
    const navLinks = document.querySelectorAll(".nav-link");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    // Collection Filter & Cards
    const filterTabs = document.querySelectorAll(".filter-tab");
    const dressCards = document.querySelectorAll(".dress-card");

    // Expanded Luxury Dress Modal Elements
    const dressModal = document.getElementById("dressModal");
    const modalOverlay = document.getElementById("modalOverlay");
    const closeModalBtn = document.getElementById("closeModal");
    const modalImageFrame = document.getElementById("modalImageFrame");
    const modalDressImage = document.getElementById("modalDressImage");
    const modalModelPlaceholder = document.getElementById("modalModelPlaceholder");
    const modalDressBtn = document.getElementById("modalDressBtn");
    const modalModelBtn = document.getElementById("modalModelBtn");
    const modalDressName = document.getElementById("modalDressName");
    const modalDressSize = document.getElementById("modalDressSize");
    const modalDressDescription = document.getElementById("modalDressDescription");
    const modalDressPrice = document.getElementById("modalDressPrice");
    const modalDressDeposit = document.getElementById("modalDressDeposit");
    const inquireButton = document.getElementById("inquireButton");
    const modalCopyBtn = document.getElementById("modalCopyBtn");
    const modalCopyNotice = document.getElementById("modalCopyNotice");

    // Quick Inquiry Form Elements
    const quickInquiryForm = document.getElementById("quickInquiryForm");
    const clientNameInput = document.getElementById("clientName");
    const dressSelect = document.getElementById("dressSelect");
    const eventDateInput = document.getElementById("eventDate");
    const clientCityInput = document.getElementById("clientCity");
    const copyInquiryBtn = document.getElementById("copyInquiryBtn");
    const inquiryCopyFeedback = document.getElementById("inquiryCopyFeedback");


    /* ------------------------------------------------------------------------
       2. MASTER COLLECTION & MODEL VIEW CONFIGURATION
       === MANUAL EDITING: PRODUCT DATA & COLLECTION CATEGORIES (C & D) ===
       ------------------------------------------------------------------------
       HOW TO MANUALLY EDIT DRESS DATA, IMAGES, PRICES & CATEGORIES:
       - `name`: Display name of the dress (e.g., "Anastasia", "Roséra").
       - `category`: Filter key that must match `data-filter` on the filter buttons
         and `data-category` on the `<article class="dress-card">` in index.html:
           * "gown"     -> LONG DRESS & GOWNS
           * "romantic" -> MINI DRESS & COCKTAILS
           * "set"      -> TOP & SKIRT
       - `categoryLabel`: Human-readable category name for reference.
       - `size`: Size range string displayed in the modal (e.g., "XS – SMALL").
       - `price`: 3-day rental rate in PHP (number only, e.g., 650).
       - `deposit`: Refundable security deposit in PHP (number only, e.g., 500).
       - `description`: Full editorial description shown in the product modal.
       - `dressImage`: Relative path to the garment cutout image (e.g., "images/amber.png").
       - `modelImage`: Relative path to the Model View photograph (e.g., "images/amberM.png"),
         or `null` if no model photo is available yet (shows the placeholder notice).
       ------------------------------------------------------------------------ */
    const dressesCatalog = {
        /* === MANUAL EDITING: ANASTASIA (LONG DRESS & GOWNS) === */
        anastasia: {
            name: "Anastasia",
            category: "gown",
            categoryLabel: "Long Dress & Gowns",
            heroEditorial: "SIGNATURE COUTURE",
            size: "XS – SMALL",
            price: 650,
            deposit: 500,
            description: "Corseted bodice with a soft draped skirt. A romantic burgundy silhouette crafted to accentuate posture and grace.",
            dressImage: "images/anastasia.png",
            modelImage: null
        },
        /* === MANUAL EDITING: ROSÉRA — ASSIGNED TO MINI DRESS & COCKTAILS ("romantic") === */
        rosera: {
            name: "Roséra",
            category: "romantic",
            categoryLabel: "Mini Dress & Cocktails",
            heroEditorial: "BLOOMING PETALS",
            size: "SMALL – MEDIUM",
            price: 650,
            deposit: 500,
            description: "An alluring crimson halter neck top and skirt set blossoming with handcrafted 3D rose petals and a fluttery silhouette.",
            dressImage: "images/rosera.png",
            modelImage: null
        },
        /* === MANUAL EDITING: VIVIENNE (LONG DRESS & GOWNS) === */
        vivienne: {
            name: "Vivienne",
            category: "gown",
            categoryLabel: "Long Dress & Gowns",
            heroEditorial: "VINTAGE DRAMA",
            size: "SMALL",
            price: 650,
            deposit: 500,
            description: "Dramatic jet-black silhouette featuring a regal boned corset and voluminous bubble hem skirt.",
            dressImage: "images/vivienne.png",
            modelImage: null
        },
        /* === MANUAL EDITING: AMBER (MINI DRESS & COCKTAILS — HAS MODEL VIEW PHOTO) === */
        amber: {
            name: "Amber",
            category: "romantic",
            categoryLabel: "Mini Dress & Cocktails",
            heroEditorial: "FLORAL ATELIER",
            size: "XS – SMALL",
            price: 550,
            deposit: 500,
            description: "Ethereal baby-blue botanical floral gown with a delicately boned lace bodice and fluttering tie-strap ribbons.",
            dressImage: "images/amber.png",
            modelImage: "images/amberM.png"
        },
        /* === MANUAL EDITING: SOLENNE (LONG DRESS & GOWNS — HAS MODEL VIEW PHOTO) === */
        solenne: {
            name: "Solenne",
            category: "gown",
            categoryLabel: "Long Dress & Gowns",
            heroEditorial: "EVENING GLAMOUR",
            size: "SMALL – MEDIUM",
            price: 700,
            deposit: 500,
            description: "Sensual midnight black backless mermaid gown crafted from fluid satin, featuring delicate criss-cross straps.",
            dressImage: "images/solenne.png",
            modelImage: "images/solenneM.jpg"
        },
        /* === MANUAL EDITING: LIEZEL (MINI DRESS & COCKTAILS) === */
        liezel: {
            name: "Liezel",
            category: "romantic",
            categoryLabel: "Mini Dress & Cocktails",
            heroEditorial: "COCKTAIL ATELIER",
            size: "SMALL – MEDIUM",
            price: 500,
            deposit: 500,
            description: "Romantic blush rose silhouette with sheer off-the-shoulder draped lace sleeves and a gentle A-line skirt.",
            dressImage: "images/liezel.png",
            modelImage: null
        },
        /* === MANUAL EDITING: SELENE — ONLY DRESS ASSIGNED TO TOP & SKIRT ("set") === */
        selene: {
            name: "Selene",
            category: "set",
            categoryLabel: "Top & Skirt",
            heroEditorial: "IVORY SCULPTURE",
            size: "MEDIUM",
            price: 550,
            deposit: 500,
            description: "Sculptural ivory 2-piece top and skirt set featuring a boned corset bodice and a fairytale skirt adorned with blooming rosettes.",
            dressImage: "images/selene.png",
            modelImage: null
        }
    };


    /* ------------------------------------------------------------------------
       3. DOUBLE-DOOR OPENING & ENHANCED LUXURY BRAND LOGO REVEAL SEQUENCE
       ------------------------------------------------------------------------ */
    let doorsOpened = false;
    let revealTriggered = false;
    let siteRevealed = false;
    let doorFallbackTimer = null;
    let doorCleanupTimer = null;
    let finishLogoTimer = null;
    let brandTimer = null;
    let doorRafId = null;

    // Click-and-Hold / Touch-and-Hold Door Opening State
    let isHoldingDoor = false;
    let lastHoldTimestamp = null;
    let targetOpenProgress = 0;   // 0..1 progressive opening accumulator
    let currentOpenProgress = 0;  // 0..1 smoothed interpolated progress

    /* MANUAL EDITING: DOOR HOLD DURATION
       Total press-and-hold duration in milliseconds (ms) required to progressively open the doors from 0% to 100%. */
    const HOLD_DURATION_MS = 1350;

    /* MANUAL EDITING: MAXIMUM DOOR OPENING ANGLE
       Maximum outward 3D hinge rotation angle in degrees (-105deg for left door, +105deg for right door). */
    const MAX_DOOR_OPEN_ANGLE = 105;

    /* MANUAL EDITING: DOOR OPENING EASING
       Smoothing interpolation factor (0.05 = slower/heavier damping, 0.25 = snappier response) while holding the doors. */
    const DOOR_OPEN_LERP_EASING = 0.16;

    /* MANUAL EDITING: DOOR OPENING THRESHOLD
       - `DOOR_HOLD_COMPLETE_THRESHOLD`: Smoothed progress (0..1) at which holding automatically completes the door swing.
       - `DOOR_RELEASE_COMPLETE_THRESHOLD`: Target progress (0..1) past which releasing the mouse/touch still finishes opening automatically. */
    const DOOR_HOLD_COMPLETE_THRESHOLD = 0.92;
    const DOOR_RELEASE_COMPLETE_THRESHOLD = 0.78;

    /* MANUAL EDITING: LOGO FINISHING DELAY
       Time in milliseconds (ms) after the logo reveal starts before the logo begins its finishing fade/scale transition. */
    const LOGO_FINISHING_DELAY_MS = 3550;

    /* MANUAL EDITING: HOMEPAGE REVEAL TIMING
       Total time in milliseconds (ms) for the logo sequence before `#brandIntro` hides completely and page scroll unlocks. */
    const HOMEPAGE_REVEAL_TIMING_MS = 4250;

    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Lock page scroll initially
    document.body.classList.add("locked");

    function clearAllIntroTimers() {
        if (doorFallbackTimer) { clearTimeout(doorFallbackTimer); doorFallbackTimer = null; }
        if (doorCleanupTimer) { clearTimeout(doorCleanupTimer); doorCleanupTimer = null; }
        if (finishLogoTimer) { clearTimeout(finishLogoTimer); finishLogoTimer = null; }
        if (brandTimer) { clearTimeout(brandTimer); brandTimer = null; }
        if (doorRafId) { cancelAnimationFrame(doorRafId); doorRafId = null; }
    }

    function clearInlineDoorStyles() {
        if (doorIntro) {
            doorIntro.classList.remove("interactive-active", "holding-door");
        }
        if (doorLeft) {
            doorLeft.style.transform = "";
            doorLeft.style.filter = "";
        }
        if (doorRight) {
            doorRight.style.transform = "";
            doorRight.style.filter = "";
        }
        const welcomeHanger = document.getElementById("welcomeHanger");
        const doorControls = document.querySelector(".door-controls");
        if (welcomeHanger) welcomeHanger.style.opacity = "";
        if (doorControls) doorControls.style.opacity = "";
    }

    function openDoors() {
        if (doorsOpened || siteRevealed) return;
        doorsOpened = true;
        isHoldingDoor = false;
        lastHoldTimestamp = null;

        if (doorRafId) {
            cancelAnimationFrame(doorRafId);
            doorRafId = null;
        }

        if (doorHoldProgressFill) {
            doorHoldProgressFill.style.width = "100%";
        }
        if (doorHoldSubtext) {
            doorHoldSubtext.textContent = "Welcome to Cielona Rentals...";
        }

        // Remove inline interactive styles on next frame so CSS transition smoothly completes from current angle to 105deg
        if (doorIntro) {
            doorIntro.classList.remove("interactive-active", "holding-door");
        }

        brandIntro.classList.add("show");
        brandIntro.setAttribute("aria-hidden", "false");

        requestAnimationFrame(() => {
            clearInlineDoorStyles();
            doorIntro.classList.add("opening");
        });

        function triggerBrandReveal() {
            if (revealTriggered || siteRevealed) return;
            revealTriggered = true;

            if (doorFallbackTimer) {
                clearTimeout(doorFallbackTimer);
                doorFallbackTimer = null;
            }

            doorIntro.classList.add("hidden");
            doorIntro.setAttribute("aria-hidden", "true");
            doorCleanupTimer = setTimeout(() => {
                doorIntro.style.display = "none";
            }, 480);

            requestAnimationFrame(() => {
                brandIntro.classList.add("animating");
            });

            /* MANUAL EDITING: LOGO FINISHING DELAY */
            finishLogoTimer = setTimeout(() => {
                if (siteRevealed) return;
                mainWebsite.classList.add("visible");
                mainWebsite.setAttribute("aria-hidden", "false");

                brandIntro.classList.add("finishing");
            }, LOGO_FINISHING_DELAY_MS);

            /* MANUAL EDITING: HOMEPAGE REVEAL TIMING */
            brandTimer = setTimeout(showWebsite, HOMEPAGE_REVEAL_TIMING_MS);
        }

        if (doorLeft) {
            doorLeft.addEventListener("transitionend", function onDoorTransitionEnd(e) {
                if (e.target === doorLeft && e.propertyName === "transform") {
                    doorLeft.removeEventListener("transitionend", onDoorTransitionEnd);
                    triggerBrandReveal();
                }
            });
        }

        const remainingRatio = Math.max(0.22, 1 - currentOpenProgress);
        doorFallbackTimer = setTimeout(triggerBrandReveal, Math.round(1700 * remainingRatio));
    }

    function skipDoorIntro() {
        if (siteRevealed) return;
        doorsOpened = true;
        revealTriggered = true;
        isHoldingDoor = false;
        clearAllIntroTimers();
        clearInlineDoorStyles();

        doorIntro.classList.remove("opening");
        doorIntro.classList.add("hidden");
        doorIntro.setAttribute("aria-hidden", "true");
        doorIntro.style.display = "none";

        brandIntro.classList.remove("show", "animating", "finishing");
        brandIntro.setAttribute("aria-hidden", "true");
        brandIntro.style.display = "none";

        showWebsite();
    }

    function showWebsite() {
        if (siteRevealed) return;
        siteRevealed = true;
        isHoldingDoor = false;
        clearAllIntroTimers();
        clearInlineDoorStyles();

        mainWebsite.classList.add("visible");
        mainWebsite.setAttribute("aria-hidden", "false");

        brandIntro.classList.remove("show", "animating");
        brandIntro.setAttribute("aria-hidden", "true");
        brandIntro.style.display = "none";

        doorIntro.style.display = "none";
        document.body.classList.remove("locked");

        startHeroAutoplay();
    }

    if (skipIntroBtn) skipIntroBtn.addEventListener("click", skipDoorIntro);
    if (skipBrandBtn) skipBrandBtn.addEventListener("click", skipDoorIntro);

    // Accessible button & keyboard activation
    if (openDoorsBtn) {
        openDoorsBtn.addEventListener("click", () => {
            if (!doorsOpened && !siteRevealed && targetOpenProgress < 0.08) {
                openDoors();
            }
        });
        openDoorsBtn.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openDoors();
            }
        });
    }

    if (doorLeft) {
        doorLeft.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openDoors();
            }
        });
    }
    if (doorRight) {
        doorRight.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openDoors();
            }
        });
    }


    /* ------------------------------------------------------------------------
       4. CLICK-AND-HOLD & TOUCH-AND-HOLD DOOR OPENING INTERACTION
       - Pressing and holding on the doors smoothly and progressively opens both doors symmetrically
       - Releasing early smoothly pauses at current progress (never abruptly snaps shut or resets)
       - Holding again continues seamlessly from the current progress
       - Reaching the hold threshold automatically finishes opening the doors and starts logo reveal
       ------------------------------------------------------------------------ */
    function renderHoldDoorProgress(timestamp) {
        if (doorsOpened || siteRevealed) {
            doorRafId = null;
            return;
        }

        if (isHoldingDoor) {
            if (lastHoldTimestamp === null) {
                lastHoldTimestamp = timestamp;
            }
            const elapsed = Math.max(0, timestamp - lastHoldTimestamp);
            lastHoldTimestamp = timestamp;

            const deltaProgress = elapsed / HOLD_DURATION_MS;
            targetOpenProgress = Math.min(1, targetOpenProgress + deltaProgress);
        } else {
            lastHoldTimestamp = null;
        }

        /* MANUAL EDITING: DOOR OPENING EASING */
        // Smooth interpolation (lerp) toward target progress
        currentOpenProgress += (targetOpenProgress - currentOpenProgress) * DOOR_OPEN_LERP_EASING;

        if (Math.abs(targetOpenProgress - currentOpenProgress) < 0.001) {
            currentOpenProgress = targetOpenProgress;
        }

        /* MANUAL EDITING: MAXIMUM DOOR OPENING ANGLE */
        const maxInteractiveAngle = MAX_DOOR_OPEN_ANGLE;
        const angle = currentOpenProgress * maxInteractiveAngle;
        const brightness = 1 - (currentOpenProgress * 0.14);
        const fadeOverlay = Math.max(0, 1 - (currentOpenProgress * 1.45));

        if (doorIntro) {
            doorIntro.classList.add("interactive-active");
        }
        if (brandIntro && currentOpenProgress > 0.02 && !brandIntro.classList.contains("show")) {
            brandIntro.classList.add("show");
            brandIntro.setAttribute("aria-hidden", "false");
        }
        if (doorLeft) {
            doorLeft.style.transform = `rotateY(${-angle.toFixed(2)}deg)`;
            doorLeft.style.filter = `brightness(${brightness.toFixed(3)})`;
        }
        if (doorRight) {
            doorRight.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
            doorRight.style.filter = `brightness(${brightness.toFixed(3)})`;
        }

        if (doorHoldProgressFill) {
            const pct = Math.min(100, Math.round(currentOpenProgress * 100));
            doorHoldProgressFill.style.width = `${pct}%`;
        }

        const welcomeHanger = document.getElementById("welcomeHanger");
        const doorControls = document.querySelector(".door-controls");
        if (welcomeHanger) welcomeHanger.style.opacity = fadeOverlay.toFixed(3);
        if (doorControls) doorControls.style.opacity = Math.max(0.28, fadeOverlay).toFixed(3);

        /* MANUAL EDITING: DOOR OPENING THRESHOLD */
        // Once hold duration reaches completion threshold, finish opening automatically & start logo reveal
        if (currentOpenProgress >= DOOR_HOLD_COMPLETE_THRESHOLD || targetOpenProgress >= 0.98) {
            doorRafId = null;
            openDoors();
            return;
        }

        if (isHoldingDoor || Math.abs(targetOpenProgress - currentOpenProgress) > 0.001) {
            doorRafId = requestAnimationFrame(renderHoldDoorProgress);
        } else {
            doorRafId = null;
        }
    }

    function startHoldingDoor(e) {
        if (doorsOpened || siteRevealed) return;
        // Ignore Skip Intro button clicks
        if (e && e.target && e.target.closest("#skipIntro")) return;
        // Only respond to primary mouse button or touch/pen
        if (e && typeof e.button === "number" && e.button !== 0) return;

        if (prefersReducedMotion) {
            openDoors();
            return;
        }

        isHoldingDoor = true;
        lastHoldTimestamp = null;

        if (doorIntro) {
            doorIntro.classList.add("holding-door");
        }
        if (doorHoldSubtext) {
            doorHoldSubtext.textContent = "Keep holding to open doors...";
        }

        if (!doorRafId) {
            doorRafId = requestAnimationFrame(renderHoldDoorProgress);
        }
    }

    function stopHoldingDoor() {
        if (!isHoldingDoor || doorsOpened || siteRevealed) return;
        isHoldingDoor = false;
        lastHoldTimestamp = null;

        if (doorIntro) {
            doorIntro.classList.remove("holding-door");
        }

        /* MANUAL EDITING: DOOR OPENING THRESHOLD */
        // If user already held past threshold (default 78%), complete opening smoothly
        if (targetOpenProgress >= DOOR_RELEASE_COMPLETE_THRESHOLD) {
            openDoors();
            return;
        }

        // Otherwise pause smoothly at current progress so holding again resumes seamlessly
        if (doorHoldSubtext && targetOpenProgress > 0.03) {
            doorHoldSubtext.textContent = "Hold again to continue opening...";
        }
    }

    if (doorIntro) {
        doorIntro.addEventListener("pointerdown", startHoldingDoor);
        doorIntro.addEventListener("contextmenu", (e) => {
            if (!doorsOpened && !siteRevealed) {
                e.preventDefault();
            }
        });
    }

    window.addEventListener("pointerup", stopHoldingDoor);
    window.addEventListener("pointercancel", stopHoldingDoor);
    window.addEventListener("blur", stopHoldingDoor);


    /* ------------------------------------------------------------------------
       5. STICKY NAVBAR SCROLL SPY & BACK TO TOP VISIBILITY
       ------------------------------------------------------------------------ */
    function scrollToTopSmooth() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    if (footerBackToTopBtn) {
        footerBackToTopBtn.addEventListener("click", scrollToTopSmooth);
    }
    if (backToTopFloatBtn) {
        backToTopFloatBtn.addEventListener("click", scrollToTopSmooth);
    }

    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        if (backToTopFloatBtn) {
            if (window.scrollY > 380) {
                backToTopFloatBtn.classList.add("visible");
            } else {
                backToTopFloatBtn.classList.remove("visible");
            }
        }

        updateActiveNavLink();
    }, { passive: true });

    function updateActiveNavLink() {
        const sections = document.querySelectorAll("section[id]");
        const scrollPosition = window.scrollY + 140;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }


    /* ------------------------------------------------------------------------
       6. MOBILE NAVIGATION DRAWER
       ------------------------------------------------------------------------ */
    function toggleMobileDrawer(open) {
        const isOpen = open !== undefined ? open : !mobileDrawer.classList.contains("active");

        if (isOpen) {
            mobileDrawer.classList.add("active");
            drawerBackdrop.classList.add("active");
            mobileToggle.classList.add("open");
            mobileToggle.setAttribute("aria-expanded", "true");
            mobileDrawer.setAttribute("aria-hidden", "false");
            document.body.classList.add("locked");
        } else {
            mobileDrawer.classList.remove("active");
            drawerBackdrop.classList.remove("active");
            mobileToggle.classList.remove("open");
            mobileToggle.setAttribute("aria-expanded", "false");
            mobileDrawer.setAttribute("aria-hidden", "true");
            if (siteRevealed && !dressModal.classList.contains("active")) {
                document.body.classList.remove("locked");
            }
        }
    }

    if (mobileToggle) mobileToggle.addEventListener("click", () => toggleMobileDrawer());
    if (drawerClose) drawerClose.addEventListener("click", () => toggleMobileDrawer(false));
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => toggleMobileDrawer(false));

    drawerLinks.forEach(link => {
        link.addEventListener("click", () => toggleMobileDrawer(false));
    });


    /* ------------------------------------------------------------------------
       7. MINIMALIST HERO DRESS SLIDESHOW (SURROUNDED BY HD FRAMEE.JPG)
       ------------------------------------------------------------------------ */
    const heroDressesList = [
        { id: "anastasia", name: "Anastasia", editorial: "SIGNATURE COUTURE", image: "images/anastasia.png" },
        { id: "rosera", name: "Roséra", editorial: "BLOOMING PETALS", image: "images/rosera.png" },
        { id: "vivienne", name: "Vivienne", editorial: "VINTAGE DRAMA", image: "images/vivienne.png" },
        { id: "amber", name: "Amber", editorial: "FLORAL ATELIER", image: "images/amber.png" },
        { id: "solenne", name: "Solenne", editorial: "EVENING GLAMOUR", image: "images/solenne.png" },
        { id: "liezel", name: "Liezel", editorial: "COCKTAIL ATELIER", image: "images/liezel.png" },
        { id: "selene", name: "Selene", editorial: "IVORY SCULPTURE", image: "images/selene.png" }
    ];

    let currentHeroIndex = 0;
    let heroSlideInterval = null;
    const heroSlides = document.querySelectorAll(".hero-slide");
    const heroDots = document.querySelectorAll("#heroSlidePagination .page-dot");
    const heroCategory = document.getElementById("heroSlideCategory");
    const heroName = document.getElementById("heroSlideName");
    const heroPrevBtn = document.getElementById("heroSlidePrev");
    const heroNextBtn = document.getElementById("heroSlideNext");
    const heroSlideshowEl = document.getElementById("heroSlideshow");

    function updateHeroSlide(index) {
        if (!heroSlides || heroSlides.length === 0) return;
        currentHeroIndex = (index + heroDressesList.length) % heroDressesList.length;
        const item = heroDressesList[currentHeroIndex];

        heroSlides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentHeroIndex);
        });

        heroDots.forEach((dot, i) => {
            const isActive = (i === currentHeroIndex);
            dot.classList.toggle("active", isActive);
            dot.setAttribute("aria-selected", isActive ? "true" : "false");
        });

        if (heroCategory) heroCategory.textContent = item.editorial;
        if (heroName) heroName.textContent = item.name;
    }

    function nextHeroSlide() {
        updateHeroSlide(currentHeroIndex + 1);
    }

    function prevHeroSlide() {
        updateHeroSlide(currentHeroIndex - 1);
    }

    function startHeroAutoplay() {
        if (heroSlideInterval) clearInterval(heroSlideInterval);
        heroSlideInterval = setInterval(nextHeroSlide, 4200);
    }

    function stopHeroAutoplay() {
        if (heroSlideInterval) clearInterval(heroSlideInterval);
    }

    if (heroPrevBtn) {
        heroPrevBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            prevHeroSlide();
            startHeroAutoplay();
        });
    }

    if (heroNextBtn) {
        heroNextBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            nextHeroSlide();
            startHeroAutoplay();
        });
    }

    heroDots.forEach((dot, index) => {
        dot.addEventListener("click", (e) => {
            e.stopPropagation();
            updateHeroSlide(index);
            startHeroAutoplay();
        });
    });

    if (heroSlideshowEl) {
        heroSlideshowEl.addEventListener("mouseenter", stopHeroAutoplay);
        heroSlideshowEl.addEventListener("mouseleave", startHeroAutoplay);

        heroSlideshowEl.addEventListener("click", (e) => {
            if (e.target.closest(".slide-nav-btn") || e.target.closest(".page-dot")) return;
            const currentItem = heroDressesList[currentHeroIndex];
            const targetCard = Array.from(dressCards).find(card => card.dataset.id === currentItem.id || card.dataset.name === currentItem.name);
            if (targetCard) {
                openDressModal(targetCard);
            }
        });
    }

    updateHeroSlide(0);


    /* ------------------------------------------------------------------------
       8. COLLECTION CATEGORY FILTER TABS
       === MANUAL EDITING: COLLECTION FILTER LOGIC (C. COLLECTION CATEGORIES) ===
       - Matches the `data-filter` attribute of `.filter-tab` buttons ("all", "gown",
         "romantic", "set") against the `data-category` attribute of each `.dress-card`.
       ------------------------------------------------------------------------ */
    filterTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            filterTabs.forEach(t => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });

            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");

            const filterValue = tab.getAttribute("data-filter");

            dressCards.forEach(card => {
                const category = card.getAttribute("data-category");

                if (filterValue === "all" || category === filterValue) {
                    card.classList.remove("hidden-by-filter");
                    card.style.opacity = "0";
                    card.style.transform = "translateY(12px)";
                    setTimeout(() => {
                        card.style.transition = "opacity 0.35s ease, transform 0.35s ease";
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    }, 40);
                } else {
                    card.classList.add("hidden-by-filter");
                }
            });
        });
    });


    /* ------------------------------------------------------------------------
       9. CARD-LEVEL VIEW TOGGLE SWITCHER
       ------------------------------------------------------------------------ */
    document.querySelectorAll(".card-photo-toggle .photo-toggle-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const card = btn.closest(".dress-card");
            if (!card) return;

            const targetView = btn.dataset.targetView;
            const dressId = card.dataset.id;
            const catalogItem = dressesCatalog[dressId];
            const cardImg = card.querySelector(".primary-card-img");
            const toggleButtons = card.querySelectorAll(".photo-toggle-btn");

            toggleButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            if (targetView === "model") {
                if (catalogItem && catalogItem.modelImage) {
                    if (cardImg) {
                        cardImg.src = catalogItem.modelImage;
                        cardImg.alt = `${catalogItem.name} on Model`;
                    }
                } else {
                    openDressModal(card, "model");
                }
            } else {
                if (catalogItem && catalogItem.dressImage) {
                    if (cardImg) {
                        cardImg.src = catalogItem.dressImage;
                        cardImg.alt = `${catalogItem.name} Dress`;
                    }
                }
            }
        });
    });


    /* ------------------------------------------------------------------------
       10. EXPANDED LUXURY DRESS DETAILS MODAL
       === MANUAL EDITING: PRODUCT MODAL FRAME & MODEL VIEW TOGGLE (A & D) ===
       - When `view === "model"` and `activeModalDress.modelImage` exists:
         Adds `.model-view-active` to `#modalImageFrame` and `.is-model-photo`
         to `#modalDressImage` so the model photo fills the inner opening of
         `images/frame.png` (configured via CSS variables in style.css).
       - When `view === "garment"` (Atelier Garment):
         Removes `.model-view-active` and `.is-model-photo` so the cutout dress
         is centered inside the frame with `object-fit: contain`.
       ------------------------------------------------------------------------ */
    let activeModalDress = null;
    let activeModalView = "garment";

    function setModalView(view) {
        if (!activeModalDress) return;
        activeModalView = view;

        if (view === "model") {
            modalDressBtn.classList.remove("active");
            modalModelBtn.classList.add("active");

            if (activeModalDress.modelImage) {
                if (modalImageFrame) modalImageFrame.classList.add("model-view-active");
                modalDressImage.classList.add("is-model-photo");
                modalDressImage.src = activeModalDress.modelImage;
                modalDressImage.alt = `${activeModalDress.name} on Model — Cielona Rentals`;
                modalDressImage.style.display = "block";
                modalModelPlaceholder.style.display = "none";
            } else {
                if (modalImageFrame) modalImageFrame.classList.remove("model-view-active");
                modalDressImage.classList.remove("is-model-photo");
                modalDressImage.style.display = "none";
                modalModelPlaceholder.style.display = "flex";
            }
        } else {
            modalModelBtn.classList.remove("active");
            modalDressBtn.classList.add("active");
            if (modalImageFrame) modalImageFrame.classList.remove("model-view-active");
            modalDressImage.classList.remove("is-model-photo");
            modalDressImage.src = activeModalDress.dressImage;
            modalDressImage.alt = `${activeModalDress.name} Dress — Cielona Rentals`;
            modalDressImage.style.display = "block";
            modalModelPlaceholder.style.display = "none";
        }
    }

    if (modalDressBtn) modalDressBtn.addEventListener("click", () => setModalView("garment"));
    if (modalModelBtn) modalModelBtn.addEventListener("click", () => setModalView("model"));

    function openDressModal(card, initialView = "garment") {
        const dressId = card.dataset.id;
        const catalogItem = dressesCatalog[dressId] || {
            name: card.dataset.name || "Cielona Silhouette",
            category: card.dataset.category || "gown",
            size: card.dataset.size || "Standard",
            price: Number(card.dataset.price) || 650,
            deposit: Number(card.dataset.deposit) || 500,
            description: card.dataset.description || "Curated formal silhouette.",
            dressImage: card.dataset.dressImage || "images/amber.png",
            modelImage: card.dataset.modelImage || null
        };

        activeModalDress = catalogItem;

        modalDressName.textContent = catalogItem.name;
        modalDressSize.textContent = catalogItem.size.toUpperCase();
        modalDressDescription.textContent = catalogItem.description;
        modalDressPrice.textContent = Number(catalogItem.price).toLocaleString("en-PH");
        modalDressDeposit.textContent = `₱${Number(catalogItem.deposit).toLocaleString("en-PH")} PHP`;

        if (modalCopyNotice) modalCopyNotice.textContent = "";

        if (dressSelect) {
            for (let option of dressSelect.options) {
                if (option.value.includes(catalogItem.name)) {
                    dressSelect.value = option.value;
                    break;
                }
            }
        }

        setModalView(initialView);

        dressModal.classList.add("active");
        dressModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("locked");

        if (closeModalBtn) closeModalBtn.focus();
    }

    function closeDressModal() {
        dressModal.classList.remove("active");
        dressModal.setAttribute("aria-hidden", "true");
        if (siteRevealed && !mobileDrawer.classList.contains("active")) {
            document.body.classList.remove("locked");
        }
    }

    dressCards.forEach(card => {
        card.addEventListener("click", (e) => {
            if (e.target.closest(".card-photo-toggle")) return;
            openDressModal(card);
        });

        card.setAttribute("tabindex", "0");
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openDressModal(card);
            }
        });
    });

    if (closeModalBtn) closeModalBtn.addEventListener("click", closeDressModal);
    if (modalOverlay) modalOverlay.addEventListener("click", closeDressModal);

    if (modalCopyBtn) {
        modalCopyBtn.addEventListener("click", async () => {
            if (!activeModalDress) return;

            const textToCopy = `Hi Cielona Rentals! ✨ I would love to inquire about renting the ${activeModalDress.name} piece (Size: ${activeModalDress.size}, Rate: ₱${activeModalDress.price} / 3 days). Is this available for my event date? Thank you!`;

            try {
                await navigator.clipboard.writeText(textToCopy);
                modalCopyNotice.textContent = "✓ Inquiry details copied! Ready to paste into Instagram DM.";
                setTimeout(() => {
                    modalCopyNotice.textContent = "";
                }, 4000);
            } catch (err) {
                window.prompt("Copy this inquiry message:", textToCopy);
            }
        });
    }


    /* ------------------------------------------------------------------------
       11. QUICK INQUIRY BUILDER (CONTACT SECTION)
       ------------------------------------------------------------------------ */
    if (copyInquiryBtn) {
        copyInquiryBtn.addEventListener("click", async () => {
            const name = clientNameInput ? clientNameInput.value.trim() || "A Client" : "A Client";
            const dress = dressSelect ? dressSelect.value || "Curated Formal Piece" : "Curated Formal Piece";
            const date = eventDateInput && eventDateInput.value ? eventDateInput.value : "Flexible / To Discuss";
            const city = clientCityInput ? clientCityInput.value.trim() || "Laguna / Nearby Area" : "Laguna / Nearby Area";

            const inquiryMessage =
`Hello Cielona Rentals! ✨
I would like to inquire about reserving a gown:
• Name: ${name}
• Selected Dress: ${dress}
• Target Date: ${date}
• Location: ${city}

Could you please confirm availability and fitting arrangements? Thank you!`;

            try {
                await navigator.clipboard.writeText(inquiryMessage);
                inquiryCopyFeedback.textContent = "✓ Inquiry text copied to clipboard! Ready to send via Instagram.";
                copyInquiryBtn.style.background = "#eef7f0";
                setTimeout(() => {
                    inquiryCopyFeedback.textContent = "";
                    copyInquiryBtn.style.background = "";
                }, 4500);
            } catch (err) {
                window.prompt("Copy your inquiry message:", inquiryMessage);
            }
        });
    }


    /* ------------------------------------------------------------------------
       12. SMOOTH SCROLLING FOR ALL INTERNAL ANCHORS
       ------------------------------------------------------------------------ */
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function(event) {
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                event.preventDefault();
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    /* ------------------------------------------------------------------------
       13. GLOBAL KEYBOARD ACCESSIBILITY (ESC KEY)
       ------------------------------------------------------------------------ */
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            if (dressModal.classList.contains("active")) {
                closeDressModal();
            }
            if (mobileDrawer.classList.contains("active")) {
                toggleMobileDrawer(false);
            }
        }
    });

});

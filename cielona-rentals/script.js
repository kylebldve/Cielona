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

function initCielona() {

    /* ------------------------------------------------------------------------
       1. DOM ELEMENT REFERENCES
       ------------------------------------------------------------------------ */
    // Reference Double-Door & Preloader Intro Elements
    const doorIntro = document.getElementById("doorIntro");
    const brandIntro = document.getElementById("brandIntro");
    const mainWebsite = document.getElementById("mainWebsite");
    const openDoorsBtn = document.getElementById("openDoors");
    const skipBrandBtn = document.getElementById("skipBrand");
    const doorLeft = document.getElementById("doorLeft");
    const doorRight = document.getElementById("doorRight");
    const doorRadialGlow = document.getElementById("doorRadialGlow");
    const doorLightSeam = document.getElementById("doorLightSeam");
    const doorSheenLeft = document.getElementById("doorSheenLeft");
    const doorSheenRight = document.getElementById("doorSheenRight");
    const welcomeHanger = document.getElementById("welcomeHanger");
    const doorDragZone = document.getElementById("doorDragZone");
    const doorHoldSubtext = document.getElementById("doorHoldSubtext");
    const preloaderCanvas = document.getElementById("preloaderCanvas");
    const preloaderVideo = document.getElementById("preloaderVideo");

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
        /* === MANUAL EDITING: VIVIENNE (LONG DRESS & GOWNS — HAS MODEL VIEW PHOTO) === */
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
            modelImage: "images/vivienneM.jpg"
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
        /* === MANUAL EDITING: SELENE — TOP & SKIRT ("set") === */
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
        },
        /* === MANUAL EDITING: RUBY (MINI DRESS & COCKTAILS) === */
        ruby: {
            name: "Ruby",
            category: "romantic",
            categoryLabel: "Mini Dress & Cocktails",
            heroEditorial: "RUBY SPARKLE",
            size: "SMALL – MEDIUM",
            price: 500,
            deposit: 500,
            description: "Dazzling crimson halter cocktail dress adorned with intricate beaded embellishments, a keyhole neckline, and sculptural pleated fan ruffles along the hem.",
            dressImage: "images/ruby.png",
            modelImage: null
        },
        /* === MANUAL EDITING: IVORY (LONG DRESS & GOWNS) === */
        ivory: {
            name: "Ivory",
            category: "gown",
            categoryLabel: "Long Dress & Gowns",
            heroEditorial: "IVORY ROMANCE",
            size: "SMALL – MEDIUM",
            price: 600,
            deposit: 500,
            description: "Timeless strapless ivory floral lace gown featuring a structured boned basque-waist corset, delicate floral hip appliqué, and a sweeping full A-line skirt.",
            dressImage: "images/ivory.png",
            modelImage: null
        },
        /* === MANUAL EDITING: REIGN (LONG DRESS & SET) === */
        reign: {
            name: "Reign",
            category: "gown set",
            categoryLabel: "Long Dress & Set",
            heroEditorial: "REGAL ENSEMBLE",
            size: "SMALL – MEDIUM",
            price: 650,
            deposit: 500,
            description: "Regal two-piece ensemble pairing a champagne lace-trimmed bustier corset with a draped bronze jacquard satin mermaid maxi dress.",
            dressImage: "images/reign.png",
            modelImage: null
        },
        /* === MANUAL EDITING: IVY (TOP & SKIRT) === */
        ivy: {
            name: "Ivy",
            category: "set",
            categoryLabel: "Top & Skirt",
            heroEditorial: "MODERN ATELIER",
            size: "MEDIUM – LARGE",
            price: 700,
            deposit: 500,
            description: "Chic cream two-piece set combining a tailored strapless peplum bodice with a cascading multi-tiered floral lace midi skirt.",
            dressImage: "images/ivy.png",
            modelImage: null
        },
        /* === MANUAL EDITING: STELLA (MINI DRESS & COCKTAILS) === */
        stella: {
            name: "Stella",
            category: "romantic",
            categoryLabel: "Mini Dress & Cocktails",
            heroEditorial: "STARLIT COUTURE",
            size: "SMALL – MEDIUM",
            price: 550,
            deposit: 500,
            description: "Whimsical strapless champagne-and-ivory lace boned corset mini dress paired with a voluminous layered organza ruffle skirt and floral accent.",
            dressImage: "images/stella.png",
            modelImage: null
        },
        /* === MANUAL EDITING: SUMMER (LONG DRESS & GOWNS) === */
        summer: {
            name: "Summer",
            category: "gown",
            categoryLabel: "Long Dress & Gowns",
            heroEditorial: "GOLDEN RADIANCE",
            size: "SMALL – MEDIUM",
            price: 500,
            deposit: 500,
            description: "Radiant butter-yellow chiffon evening gown featuring flutter ruffle shoulders, a V-neckline, and cascading diagonal tiers down a floor-length skirt.",
            dressImage: "images/summer.png",
            modelImage: null
        },
        /* === MANUAL EDITING: AZURE (LONG DRESS & GOWNS) === */
        azure: {
            name: "Azure",
            category: "gown",
            categoryLabel: "Long Dress & Gowns",
            heroEditorial: "CELESTIAL GRACE",
            size: "SMALL – MEDIUM",
            price: 600,
            deposit: 500,
            description: "Graceful sky-blue floral lace evening gown designed with flutter cap sleeves, a pleated plunging V-neck bodice, boned waist panels, and a flowing A-line skirt.",
            dressImage: "images/azure.png",
            modelImage: null
        },
        /* === MANUAL EDITING: DOLLY (MINI DRESS & COCKTAILS) === */
        dolly: {
            name: "Dolly",
            category: "romantic",
            categoryLabel: "Mini Dress & Cocktails",
            heroEditorial: "SOFT CHARM",
            size: "SMALL – LARGE",
            price: 500,
            deposit: 500,
            description: "Sweet buttercream sheer chiffon babydoll cocktail dress featuring delicate spaghetti straps, a gathered bow-front bust, and a double-tiered ruffled hem.",
            dressImage: "images/dolly.png",
            modelImage: null
        },
        /* === MANUAL EDITING: AURORA (MINI DRESS & COCKTAILS) === */
        aurora: {
            name: "Aurora",
            category: "romantic",
            categoryLabel: "Mini Dress & Cocktails",
            heroEditorial: "CRYSTAL BLOOM",
            size: "XS – SMALL",
            price: 650,
            deposit: 500,
            description: "Enchanting blush-pink strapless mini dress topped with an oversized sheer tulle bow bust and intricately hand-beaded crystal and pearl floral scallops.",
            dressImage: "images/aurora.png",
            modelImage: null
        },
        /* === MANUAL EDITING: SCARLETT (MINI DRESS & COCKTAILS) === */
        scarlett: {
            name: "Scarlett",
            category: "romantic",
            categoryLabel: "Mini Dress & Cocktails",
            heroEditorial: "VELVET ALLURE",
            size: "SMALL – MEDIUM",
            price: 300,
            deposit: 500,
            description: "Romantic deep-burgundy crushed velvet cocktail dress crafted with off-the-shoulder puff sleeves, a tie-front bust, pointed corset waist, and tulle-trimmed hem.",
            dressImage: "images/scarlett.png",
            modelImage: null
        }
    };


    /* ------------------------------------------------------------------------
       3. EXACT REFERENCE DOUBLE-DOOR OPENING & LOGO PRELOADER
       Replicated 1:1 from the reference video:
       - Horizontal drag / pull interaction on `#doorDragZone` with velocity threshold
       - "Open the door" click activation on `#openDoors` with 620ms cubic-bezier slide
       - Dynamic swing animation on hanging Welcome sign (`#welcomeHanger`)
       - Warm interior radial glow expansion & sheen reflections
       - Seamless transition into the reference logo preloader (`#brandIntro`)
       - 1280x720 canvas rendering with white-background keyer (`Gd`)
       - Fallback support for local file:// execution & skip intro button
       ------------------------------------------------------------------------ */
    let doorsOpened = false;
    let doorsCompleting = false;
    let revealTriggered = false;
    let brandFinishing = false;
    let siteRevealed = false;
    let doorTimer = null;
    let doorHideTimer = null;
    let doorTweenRafId = null;
    let preloaderRafId = null;
    let preloaderTimeout = null;
    let preloaderVideoUnlocked = false;

    // Proactively begin buffering the preloader video while the entrance doors are shown
    if (preloaderVideo) {
        preloaderVideo.muted = true;
        preloaderVideo.playsInline = true;
        preloaderVideo.setAttribute("muted", "");
        preloaderVideo.setAttribute("playsinline", "");
        preloaderVideo.setAttribute("webkit-playsinline", "");
        try {
            if (preloaderVideo.readyState === 0) {
                preloaderVideo.load();
            }
        } catch (_) {}
    }

    /**
     * Unlocks muted inline video playback synchronously inside the user's tap/click
     * gesture so iOS Safari, Android Chrome, and in-app browsers always allow playback
     * after the 620ms door slide finishes.
     */
    function unlockPreloaderVideo() {
        if (!preloaderVideo || preloaderVideoUnlocked) return;
        preloaderVideoUnlocked = true;
        preloaderVideo.muted = true;
        preloaderVideo.playsInline = true;
        preloaderVideo.setAttribute("muted", "");
        preloaderVideo.setAttribute("playsinline", "");
        preloaderVideo.setAttribute("webkit-playsinline", "");

        try {
            const p = preloaderVideo.play();
            if (p && typeof p.then === "function") {
                p.then(() => {
                    if (!revealTriggered) {
                        preloaderVideo.pause();
                        try {
                            if (preloaderVideo.readyState >= 1) {
                                preloaderVideo.currentTime = 0;
                            }
                        } catch (_) {}
                    }
                }).catch(() => {
                    preloaderVideoUnlocked = false;
                });
            }
        } catch (_) {
            preloaderVideoUnlocked = false;
        }
    }

    // Interaction State
    let currentDoorProgress = 0; // 0..1
    let isDragging = false;
    let dragStartX = 0;
    let dragLastX = 0;
    let dragLastTime = 0;
    let dragVelocityX = 0;

    /* MANUAL EDITING: DOOR OPENING TIMING & VELOCITY SENSITIVITY
       - `DOOR_SLIDE_DURATION_MS`: Duration for automatic door opening slide (ms).
       - `DOOR_RELEASE_THRESHOLD`: Drag progress (0..1) required to automatically finish opening.
       - `DOOR_VELOCITY_THRESHOLD`: Quick flick velocity (px/sec) that triggers completion even below 0.45 progress. */
    const DOOR_SLIDE_DURATION_MS = 620;
    const DOOR_RELEASE_THRESHOLD = 0.45;
    const DOOR_VELOCITY_THRESHOLD = 420;

    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Lock page scroll while entrance doors are active
    document.body.classList.add("locked");

    /**
     * Updates left & right door translations and environmental effects
     * based on progress (0.0 to 1.0).
     */
    function updateDoorVisuals(p) {
        const clamped = Math.max(0, Math.min(1, p));
        currentDoorProgress = clamped;

        // Slide doors horizontally outward with GPU-composited translate3d
        if (doorLeft) {
            doorLeft.style.transform = `translate3d(${(-clamped * 100).toFixed(3)}%, 0, 0)`;
        }
        if (doorRight) {
            doorRight.style.transform = `translate3d(${(clamped * 100).toFixed(3)}%, 0, 0)`;
        }

        // Expanding warm interior glow
        if (doorRadialGlow) {
            const glowOpacity = 0.35 + clamped * 0.65;
            const glowScale = 0.9 + clamped * 0.35;
            doorRadialGlow.style.opacity = glowOpacity.toFixed(3);
            doorRadialGlow.style.transform = `scale(${glowScale.toFixed(3)})`;
        }

        // Center light seam
        if (doorLightSeam) {
            const seamOpacity = clamped > 0.02 && clamped < 0.95 ? (1 - clamped * 0.8) : 0;
            doorLightSeam.style.opacity = seamOpacity.toFixed(3);
        }

        // Specular sheen reflections
        if (doorSheenLeft) {
            doorSheenLeft.style.opacity = (clamped * 0.55).toFixed(3);
        }
        if (doorSheenRight) {
            doorSheenRight.style.opacity = (clamped * 0.55).toFixed(3);
        }
    }

    /**
     * Smoothly tweens door progress between start and end values using cubic-bezier easing.
     */
    function tweenDoorProgress(fromVal, toVal, durationMs, easingFn, onComplete) {
        if (doorTweenRafId) {
            cancelAnimationFrame(doorTweenRafId);
            doorTweenRafId = null;
        }
        const startTime = performance.now();

        function step(now) {
            const elapsed = Math.max(0, now - startTime);
            const linearT = Math.min(1, elapsed / durationMs);
            const easedT = easingFn ? easingFn(linearT) : linearT;
            const val = fromVal + (toVal - fromVal) * easedT;
            updateDoorVisuals(val);

            if (linearT < 1) {
                doorTweenRafId = requestAnimationFrame(step);
            } else {
                doorTweenRafId = null;
                updateDoorVisuals(toVal);
                if (typeof onComplete === "function") {
                    onComplete();
                }
            }
        }

        doorTweenRafId = requestAnimationFrame(step);
    }

    // Reference cubic-bezier(0.77, 0, 0.175, 1) approximation
    function easeInOutQuart(t) {
        return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
    }

    // Spring cubic-bezier(0.22, 1, 0.36, 1)
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    /**
     * Activates the door opening sequence (from button click or completed drag).
     */
    function openDoors(duration = DOOR_SLIDE_DURATION_MS) {
        if (doorsOpened || doorsCompleting || siteRevealed) return;
        doorsCompleting = true;
        isDragging = false;

        // Unlock preloader video immediately inside the user's tap/click gesture
        unlockPreloaderVideo();

        if (doorIntro) {
            doorIntro.classList.remove("dragging", "spring-closing");
            doorIntro.classList.add("auto-sliding");
        }

        // Welcome sign swing animation
        if (welcomeHanger) {
            welcomeHanger.classList.add("opening");
        }

        if (prefersReducedMotion) {
            updateDoorVisuals(1);
            onDoorsFullyOpen();
            return;
        }

        tweenDoorProgress(currentDoorProgress, 1, duration, easeInOutQuart, onDoorsFullyOpen);
    }

    function onDoorsFullyOpen() {
        doorsOpened = true;
        doorsCompleting = false;

        // Smoothly cross-fade from open doorway into the logo preloader
        doorTimer = setTimeout(() => {
            if (doorIntro) {
                doorIntro.classList.add("entered");
            }
            startBrandPreloader();
            doorHideTimer = setTimeout(() => {
                if (doorIntro) {
                    doorIntro.style.display = "none";
                }
            }, 340);
        }, 120);
    }

    /**
     * Interactive horizontal drag / pull handling
     */
    function onDragStart(e) {
        if (doorsOpened || doorsCompleting || siteRevealed) return;
        if (e && typeof e.button === "number" && e.button !== 0) return;

        if (doorTweenRafId) {
            cancelAnimationFrame(doorTweenRafId);
            doorTweenRafId = null;
        }

        // Unlock preloader video on first touch/pointer interaction
        unlockPreloaderVideo();

        isDragging = true;
        dragStartX = e.clientX;
        dragLastX = e.clientX;
        dragLastTime = performance.now();
        dragVelocityX = 0;

        if (doorIntro) {
            doorIntro.classList.add("dragging");
            doorIntro.classList.remove("auto-sliding", "spring-closing");
        }

        if (doorDragZone && doorDragZone.setPointerCapture && e.pointerId) {
            try { doorDragZone.setPointerCapture(e.pointerId); } catch (_) {}
        }
    }

    function onDragMove(e) {
        if (!isDragging || doorsOpened || doorsCompleting || siteRevealed) return;

        const deltaX = Math.abs(e.clientX - dragStartX);
        const threshold = Math.max(160, Math.min(window.innerWidth * 0.32, 320));
        const progress = Math.min(Math.max(deltaX / threshold, 0), 1);

        const now = performance.now();
        const dt = (now - dragLastTime) / 1000;
        if (dt > 0.005) {
            dragVelocityX = (e.clientX - dragLastX) / dt;
            dragLastX = e.clientX;
            dragLastTime = now;
        }

        updateDoorVisuals(progress);
    }

    function onDragEnd() {
        if (!isDragging || doorsOpened || doorsCompleting || siteRevealed) return;
        isDragging = false;

        if (doorIntro) {
            doorIntro.classList.remove("dragging");
        }

        // If pulled past threshold (45%) or flicked with high velocity
        if (currentDoorProgress >= DOOR_RELEASE_THRESHOLD || Math.abs(dragVelocityX) >= DOOR_VELOCITY_THRESHOLD) {
            openDoors(420);
        } else {
            // Spring back to closed
            if (doorIntro) {
                doorIntro.classList.add("spring-closing");
            }
            tweenDoorProgress(currentDoorProgress, 0, 360, easeOutCubic, () => {
                if (doorIntro) {
                    doorIntro.classList.remove("spring-closing");
                }
            });
        }
    }

    if (doorDragZone) {
        doorDragZone.addEventListener("pointerdown", onDragStart);
        doorDragZone.addEventListener("pointermove", onDragMove);
        doorDragZone.addEventListener("pointerup", onDragEnd);
        doorDragZone.addEventListener("pointercancel", onDragEnd);
    }

    if (openDoorsBtn) {
        openDoorsBtn.addEventListener("click", () => openDoors(DOOR_SLIDE_DURATION_MS));
        openDoorsBtn.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openDoors(DOOR_SLIDE_DURATION_MS);
            }
        });
    }

    /* ------------------------------------------------------------------------
       4. REFERENCE CIELONA LOGO PRELOADER (GPU WEBGL TRUE-ALPHA WHITE KEYER)
       - Renders `assets/preloader.mp4` (H.264) / `assets/preloader.webm` through
         a lightweight GPU WebGL fragment shader onto `#preloaderCanvas` so the
         white/cream video backdrop becomes 100% transparent true alpha on BOTH
         PC and mobile phones (bypassing iOS/Android hardware video overlay boxes
         that ignore CSS mix-blend-mode).
       - Automatically falls back to CSS `mix-blend-mode: multiply` if WebGL is
         blocked (e.g., local `file://` security restriction).
       ------------------------------------------------------------------------ */
    const brandContentBox = document.getElementById("brandContentBox");

    function createWebGLWhiteKeyer(canvas) {
        if (!canvas) return null;
        const gl =
            canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }) ||
            canvas.getContext("experimental-webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
        if (!gl) return null;

        const vsSource = `
            attribute vec2 a_pos;
            varying vec2 v_uv;
            void main() {
                v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
                gl_Position = vec4(a_pos, 0.0, 1.0);
            }
        `;

        const fsSource = `
            precision mediump float;
            uniform sampler2D u_tex;
            varying vec2 v_uv;
            void main() {
                vec4 c = texture2D(u_tex, v_uv);
                float cMax = max(c.r, max(c.g, c.b));
                float cMin = min(c.r, min(c.g, c.b));
                float chroma = cMax - cMin;
                float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
                float whiteness = lum - max(0.0, chroma - 0.06) * 1.2;
                float alpha = clamp((0.95 - whiteness) / 0.17, 0.0, 1.0);
                vec3 unmatted = alpha > 0.02
                    ? clamp((c.rgb - vec3(1.0) * (1.0 - alpha)) / alpha, 0.0, 1.0)
                    : c.rgb;
                gl_FragColor = vec4(unmatted * alpha, alpha);
            }
        `;

        function compileShader(type, source) {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                gl.deleteShader(shader);
                return null;
            }
            return shader;
        }

        const vs = compileShader(gl.VERTEX_SHADER, vsSource);
        const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
        if (!vs || !fs) return null;

        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

        gl.useProgram(program);

        const posBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
        );

        const posLoc = gl.getAttribLocation(program, "a_pos");
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        return {
            render(video) {
                if (!video || video.readyState < 2 || video.videoWidth === 0) return false;
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
                gl.clear(gl.COLOR_BUFFER_BIT);
                gl.drawArrays(gl.TRIANGLES, 0, 6);
                return true;
            }
        };
    }

    function startBrandPreloader() {
        if (revealTriggered || siteRevealed) return;
        revealTriggered = true;

        if (brandIntro) {
            brandIntro.classList.add("show");
            brandIntro.setAttribute("aria-hidden", "false");
            requestAnimationFrame(() => {
                brandIntro.classList.add("animating");
            });
        }

        if (!preloaderVideo) {
            preloaderTimeout = setTimeout(() => {
                finishBrandIntro();
            }, 2600);
            return;
        }

        preloaderVideo.classList.add("direct-video-fallback");

        // Initialize GPU WebGL alpha white-keyer (works on iOS Safari, Android Chrome, and PC)
        let webglKeyer = null;
        if (preloaderCanvas && brandContentBox) {
            try {
                webglKeyer = createWebGLWhiteKeyer(preloaderCanvas);
                if (webglKeyer) {
                    brandContentBox.classList.add("webgl-keyed");
                }
            } catch (_) {
                webglKeyer = null;
            }
        }

        function disableWebGLFallback() {
            webglKeyer = null;
            if (brandContentBox) {
                brandContentBox.classList.remove("webgl-keyed");
            }
        }

        function renderWebGLFrame() {
            if (!webglKeyer || !preloaderVideo || siteRevealed) return;
            try {
                if (!preloaderVideo.paused && !preloaderVideo.ended) {
                    webglKeyer.render(preloaderVideo);
                }
            } catch (_) {
                // Local file:// SecurityError or GPU issue -> fall back to CSS multiply video
                disableWebGLFallback();
                return;
            }
            if (!preloaderVideo.ended && !siteRevealed && webglKeyer) {
                preloaderRafId = requestAnimationFrame(renderWebGLFrame);
            }
        }

        preloaderVideo.muted = true;
        preloaderVideo.playsInline = true;
        preloaderVideo.setAttribute("muted", "");
        preloaderVideo.setAttribute("playsinline", "");
        preloaderVideo.setAttribute("webkit-playsinline", "");

        try {
            if (preloaderVideo.readyState >= 1) {
                preloaderVideo.currentTime = 0;
            }
        } catch (_) {}

        let playbackStarted = false;

        function schedulePostPlaySafetyTimer() {
            if (preloaderTimeout) {
                clearTimeout(preloaderTimeout);
                preloaderTimeout = null;
            }
            const durationMs =
                Number.isFinite(preloaderVideo.duration) && preloaderVideo.duration > 0.5
                    ? Math.ceil(preloaderVideo.duration * 1000) + 600
                    : 5200;
            preloaderTimeout = setTimeout(() => {
                finishBrandIntro();
            }, durationMs);
        }

        function onVideoPlaying() {
            if (playbackStarted || siteRevealed) return;
            playbackStarted = true;
            schedulePostPlaySafetyTimer();
            if (webglKeyer && !preloaderRafId) {
                preloaderRafId = requestAnimationFrame(renderWebGLFrame);
            }
        }

        function attemptPlay() {
            if (siteRevealed || brandFinishing) return;
            try {
                const playPromise = preloaderVideo.play();
                if (playPromise && typeof playPromise.then === "function") {
                    playPromise.then(() => {
                        if (!playbackStarted) {
                            onVideoPlaying();
                        }
                    }).catch(() => {
                        // Retry once when more media data is buffered
                    });
                }
            } catch (_) {}
        }

        preloaderVideo.addEventListener("playing", onVideoPlaying, { once: true });
        preloaderVideo.addEventListener("ended", () => {
            finishBrandIntro();
        }, { once: true });
        preloaderVideo.addEventListener("error", () => {
            finishBrandIntro();
        }, { once: true });

        // Generous initial failsafe while buffering over live networks (replaced once playing)
        preloaderTimeout = setTimeout(() => {
            finishBrandIntro();
        }, 9000);

        if (preloaderVideo.readyState >= 2) {
            attemptPlay();
        } else {
            preloaderVideo.addEventListener("canplay", attemptPlay, { once: true });
            preloaderVideo.addEventListener("loadeddata", attemptPlay, { once: true });
            try {
                if (preloaderVideo.readyState === 0) {
                    preloaderVideo.load();
                }
            } catch (_) {}
            attemptPlay();
        }
    }

    function finishBrandIntro() {
        if (siteRevealed || brandFinishing) return;
        brandFinishing = true;

        if (preloaderRafId) {
            cancelAnimationFrame(preloaderRafId);
            preloaderRafId = null;
        }
        if (preloaderTimeout) {
            clearTimeout(preloaderTimeout);
            preloaderTimeout = null;
        }

        if (brandIntro) {
            brandIntro.classList.add("finishing");
        }

        setTimeout(() => {
            showWebsite();
        }, 550);
    }

    function skipDoorIntro() {
        if (siteRevealed) return;
        doorsOpened = true;
        doorsCompleting = false;
        revealTriggered = true;
        brandFinishing = true;

        if (doorTimer) { clearTimeout(doorTimer); doorTimer = null; }
        if (doorHideTimer) { clearTimeout(doorHideTimer); doorHideTimer = null; }
        if (doorTweenRafId) { cancelAnimationFrame(doorTweenRafId); doorTweenRafId = null; }
        if (preloaderRafId) { cancelAnimationFrame(preloaderRafId); preloaderRafId = null; }
        if (preloaderTimeout) { clearTimeout(preloaderTimeout); preloaderTimeout = null; }
        if (preloaderVideo) {
            try { preloaderVideo.pause(); } catch (_) {}
        }

        if (doorIntro) {
            doorIntro.classList.add("hidden");
            doorIntro.style.display = "none";
        }
        if (brandIntro) {
            brandIntro.classList.remove("show", "animating", "finishing");
            brandIntro.style.display = "none";
        }

        showWebsite();
    }

    function showWebsite() {
        if (siteRevealed) return;
        siteRevealed = true;
        doorsCompleting = false;
        isDragging = false;

        if (doorTimer) { clearTimeout(doorTimer); doorTimer = null; }
        if (doorHideTimer) { clearTimeout(doorHideTimer); doorHideTimer = null; }
        if (doorTweenRafId) { cancelAnimationFrame(doorTweenRafId); doorTweenRafId = null; }
        if (preloaderRafId) { cancelAnimationFrame(preloaderRafId); preloaderRafId = null; }
        if (preloaderTimeout) { clearTimeout(preloaderTimeout); preloaderTimeout = null; }
        if (preloaderVideo) {
            try { preloaderVideo.pause(); } catch (_) {}
        }

        if (doorIntro) {
            doorIntro.style.display = "none";
        }
        if (brandIntro) {
            brandIntro.classList.remove("show", "animating");
            brandIntro.setAttribute("aria-hidden", "true");
            brandIntro.style.display = "none";
        }

        if (mainWebsite) {
            mainWebsite.classList.add("visible");
            mainWebsite.setAttribute("aria-hidden", "false");
        }

        document.body.classList.remove("locked");
        startHeroAutoplay();
    }

    if (skipBrandBtn) {
        skipBrandBtn.addEventListener("click", skipDoorIntro);
    }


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
        { id: "selene", name: "Selene", editorial: "IVORY SCULPTURE", image: "images/selene.png" },
        { id: "ruby", name: "Ruby", editorial: "RUBY SPARKLE", image: "images/ruby.png" },
        { id: "ivory", name: "Ivory", editorial: "IVORY ROMANCE", image: "images/ivory.png" },
        { id: "reign", name: "Reign", editorial: "REGAL ENSEMBLE", image: "images/reign.png" },
        { id: "ivy", name: "Ivy", editorial: "MODERN ATELIER", image: "images/ivy.png" },
        { id: "stella", name: "Stella", editorial: "STARLIT COUTURE", image: "images/stella.png" },
        { id: "summer", name: "Summer", editorial: "GOLDEN RADIANCE", image: "images/summer.png" },
        { id: "azure", name: "Azure", editorial: "CELESTIAL GRACE", image: "images/azure.png" },
        { id: "dolly", name: "Dolly", editorial: "SOFT CHARM", image: "images/dolly.png" },
        { id: "aurora", name: "Aurora", editorial: "CRYSTAL BLOOM", image: "images/aurora.png" },
        { id: "scarlett", name: "Scarlett", editorial: "VELVET ALLURE", image: "images/scarlett.png" }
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
                const category = card.getAttribute("data-category") || "";
                const categories = category.split(/\s+/).filter(Boolean);

                if (filterValue === "all" || categories.includes(filterValue)) {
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

}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCielona);
} else {
    initCielona();
}
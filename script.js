/* =========================================
   THE STORY OF HER
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   01. ELEMENT REFERENCES
========================================= */

const gate = document.getElementById("gate");

const mainContent = document.getElementById("main-content");

const passwordForm = document.getElementById("password-form");

const passwordInput = document.getElementById("password-input");

const passwordMessage = document.getElementById("password-message");

const unlockButton = document.getElementById("unlock-button");

const pages = document.querySelectorAll(".page");

const floatingNavigation = document.getElementById(
    "floating-navigation"
);

const backgroundMusic = document.getElementById(
    "background-music"
);

const musicToggle = document.getElementById("music-toggle");

const navMusic = document.getElementById("nav-music");

const navHome = document.getElementById("nav-home");

const navCurrent = document.querySelector(".nav-current");

const navProgressBar = document.getElementById(
    "nav-progress-bar"
);

const musicLabel = document.querySelector(".music-label");

const musicIcon = document.querySelector(".music-icon");


/* =========================================
   02. WEBSITE SETTINGS
========================================= */

const SECRET_PASSWORD = "1990";

const chapterOrder = [
    "opening",
    "chapters",
    "chapter-01",
    "chapter-02",
    "chapter-03",
    "chapter-04",
    "letter",
    "final",
    "surprise"
];

let currentPage = "gate";

let musicPlaying = false;

let websiteUnlocked = false;


/* =========================================
   03. PAGE NAVIGATION
========================================= */

function showPage(pageId) {

    const targetPage = document.getElementById(pageId);

    if (!targetPage) {
        console.error("Page not found:", pageId);
        return;
    }

    pages.forEach(page => {

        page.classList.remove("active");

    });

    targetPage.classList.add("active");

    currentPage = pageId;

    updateNavigation();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    updateFloatingNavigation();

}


/* =========================================
   04. UPDATE NAVIGATION
========================================= */

function updateNavigation() {

    const chapterIndex = chapterOrder.indexOf(currentPage);

    const visibleIndex = Math.max(
        0,
        Math.min(chapterIndex, 5)
    );

    if (navCurrent) {

        navCurrent.textContent = String(
            visibleIndex + 1
        ).padStart(2, "0");

    }

    if (navProgressBar) {

        const progress = ((visibleIndex + 1) / 6) * 100;

        navProgressBar.style.width = progress + "%";

    }

}


/* =========================================
   05. FLOATING NAVIGATION VISIBILITY
========================================= */

function updateFloatingNavigation() {

    const hiddenPages = [
        "gate",
        "opening",
        "chapters"
    ];

    if (hiddenPages.includes(currentPage)) {

        floatingNavigation.classList.remove("visible");

    } else {

        floatingNavigation.classList.add("visible");

    }

}


/* =========================================
   06. PASSWORD SYSTEM
========================================= */

passwordForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === SECRET_PASSWORD) {

        websiteUnlocked = true;

        passwordMessage.textContent = "";

        unlockButton.disabled = true;

        unlockButton.textContent = "WELCOME";

        gate.style.transition = "opacity 1s ease";

        gate.style.opacity = "0";

        setTimeout(() => {

            gate.classList.remove("active");

            mainContent.hidden = false;

            showPage("opening");

            gate.style.display = "none";

        }, 1000);

    } else {

        passwordMessage.textContent =
            "That doesn't seem to be the right year. Try again.";

        passwordInput.value = "";

        passwordInput.focus();

        passwordInput.style.borderColor = "#C88B7C";

        setTimeout(() => {

            passwordInput.style.borderColor = "";

        }, 1000);

    }

});


/* =========================================
   07. START THE STORY
========================================= */

const startStoryButton = document.getElementById(
    "start-story"
);

startStoryButton.addEventListener("click", async function() {

    showPage("chapters");

    await playMusic();

});


/* =========================================
   08. CHAPTER MENU BUTTONS
========================================= */

const chapterCards = document.querySelectorAll(
    ".chapter-card"
);

chapterCards.forEach(card => {

    card.addEventListener("click", function() {

        const targetChapter = this.dataset.chapter;

        showPage(targetChapter);

    });

});


/* =========================================
   09. NEXT CHAPTER BUTTONS
========================================= */

const nextChapterButtons = document.querySelectorAll(
    ".next-chapter"
);

nextChapterButtons.forEach(button => {

    button.addEventListener("click", function() {

        const nextPage = this.dataset.next;

        showPage(nextPage);

    });

});


/* =========================================
   10. BACK TO CHAPTER MENU
========================================= */

const backButtons = document.querySelectorAll(
    ".back-to-menu"
);

backButtons.forEach(button => {

    button.addEventListener("click", function() {

        showPage("chapters");

    });

});


/* =========================================
   11. FLOATING NAV HOME
========================================= */

navHome.addEventListener("click", function() {

    showPage("chapters");

});


/* =========================================
   12. MUSIC PLAYER
========================================= */

async function playMusic() {

    if (!backgroundMusic) return;

    try {

        await backgroundMusic.play();

        musicPlaying = true;

        updateMusicUI();

    } catch (error) {

        console.log(
            "Music requires another user interaction.",
            error
        );

        musicPlaying = false;

        updateMusicUI();

    }

}


function pauseMusic() {

    backgroundMusic.pause();

    musicPlaying = false;

    updateMusicUI();

}


async function toggleMusic() {

    if (musicPlaying) {

        pauseMusic();

    } else {

        await playMusic();

    }

}


function updateMusicUI() {

    if (musicPlaying) {

        musicLabel.textContent = "MUSIC ON";

        musicIcon.textContent = "♫";

        musicToggle.setAttribute(
            "aria-pressed",
            "true"
        );

        navMusic.textContent = "♫";

    } else {

        musicLabel.textContent = "MUSIC OFF";

        musicIcon.textContent = "♪";

        musicToggle.setAttribute(
            "aria-pressed",
            "false"
        );

        navMusic.textContent = "♪";

    }

}


musicToggle.addEventListener("click", toggleMusic);

navMusic.addEventListener("click", toggleMusic);


/* =========================================
   13. SLIDESHOW SYSTEM
========================================= */

const sliders = document.querySelectorAll(
    ".cinematic-slider"
);

sliders.forEach(slider => {

    const slides = slider.querySelectorAll(".slide");

    const previousButton = slider.querySelector(
        ".prev-slide"
    );

    const nextButton = slider.querySelector(
        ".next-slide"
    );

    const counter = slider.querySelector(
        ".slide-counter"
    );

    let currentSlide = 0;


    function displaySlide(index) {

        if (slides.length === 0) return;

        slides.forEach(slide => {

            slide.classList.remove("active");

        });

        currentSlide = (
            index + slides.length
        ) % slides.length;

        slides[currentSlide].classList.add("active");

        counter.textContent =
            String(currentSlide + 1).padStart(2, "0") +
            " / " +
            String(slides.length).padStart(2, "0");

    }


    previousButton.addEventListener("click", function() {

        displaySlide(currentSlide - 1);

    });


    nextButton.addEventListener("click", function() {

        displaySlide(currentSlide + 1);

    });


    displaySlide(0);

});


/* =========================================
   14. PHOTO LIGHTBOX
========================================= */

const lightbox = document.getElementById(
    "photo-lightbox"
);

const lightboxImage = document.getElementById(
    "lightbox-image"
);

const lightboxCaption = document.getElementById(
    "lightbox-caption"
);

const closeLightboxButton = document.getElementById(
    "close-lightbox"
);

const galleryPhotos = document.querySelectorAll(
    ".photo-gallery img"
);


galleryPhotos.forEach(photo => {

    photo.addEventListener("click", function() {

        lightboxImage.src = this.src;

        lightboxImage.alt = this.alt;

        const caption = this.parentElement.querySelector(
            "figcaption"
        );

        lightboxCaption.textContent = caption
            ? caption.textContent
            : "";

        lightbox.hidden = false;

        document.body.style.overflow = "hidden";

    });

});


function closeLightbox() {

    lightbox.hidden = true;

    lightboxImage.src = "";

    document.body.style.overflow = "";

}


closeLightboxButton.addEventListener(
    "click",
    closeLightbox
);


lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* =========================================
   15. SURPRISE ENDING
========================================= */

const surpriseButton = document.getElementById(
    "surprise-button"
);

surpriseButton.addEventListener("click", function() {

    showPage("surprise");

});


/* =========================================
   16. REPLAY EXPERIENCE
========================================= */

const replayButton = document.getElementById(
    "replay-story"
);

replayButton.addEventListener("click", function() {

    closeLightbox();

    showPage("opening");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================
   17. KEYBOARD SUPPORT
========================================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        if (!lightbox.hidden) {

            closeLightbox();

        }

    }

});


/* =========================================
   18. INITIALIZE WEBSITE
========================================= */

function initializeWebsite() {

    mainContent.hidden = true;

    floatingNavigation.classList.remove("visible");

    lightbox.hidden = true;

    updateMusicUI();

    console.log(
        "THE STORY OF HER initialized successfully."
    );

}


initializeWebsite();


/* =========================================
   END OF SCRIPT
========================================= */
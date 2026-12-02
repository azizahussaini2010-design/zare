

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let isPlaying = false;

musicButton.addEventListener("click", async () => {

    if (!isPlaying) {

        try {
            await music.play();

            isPlaying = true;
            musicButton.innerHTML = "♫ Pause Music";

        } catch (error) {
            console.log("Music could not play:", error);
        }

    } else {

        music.pause();

        isPlaying = false;
        musicButton.innerHTML = "♫ Play Music";

    }

});


/* =========================
   SMOOTH SCROLL
========================= */

function scrollToGallery() {

    document.getElementById("gallery").scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================
   FLOATING STARS
========================= */

const starsContainer = document.querySelector(".stars");

function createStar() {

    const star = document.createElement("span");

    star.innerHTML = "✦";

    star.style.position = "fixed";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";

    star.style.color = "#e9c5ff";
    star.style.fontSize = Math.random() * 12 + 5 + "px";

    star.style.opacity = Math.random() * 0.7 + 0.2;

    star.style.pointerEvents = "none";
    star.style.zIndex = "-1";

    star.style.animation = `twinkle ${
        Math.random() * 3 + 2
    }s ease-in-out infinite`;

    starsContainer.appendChild(star);

}

for (let i = 0; i < 45; i++) {
    createStar();
}


/* =========================
   ADD TWINKLE ANIMATION
========================= */

const style = document.createElement("style");

style.innerHTML = `
@keyframes twinkle {

    0%, 100% {
        opacity: 0.2;
        transform: scale(0.7);
    }

    50% {
        opacity: 1;
        transform: scale(1.3);
    }

}
`;

document.head.appendChild(style);


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
    ".introduction, .photo-card, .journey, .quality-card, .message, .final-surprise"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


/* =========================
   REVEAL STYLE
========================= */

const revealStyle = document.createElement("style");

revealStyle.innerHTML = `

.reveal {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 1s ease, transform 1s ease;
}

.reveal.show {
    opacity: 1;
    transform: translateY(0);
}

`;

document.head.appendChild(revealStyle);


/* =========================
   PHOTO INTERACTION
========================= */

const photos = document.querySelectorAll(".photo-card");

photos.forEach(photo => {

    photo.addEventListener("mouseenter", () => {

        photo.style.transform = "translateY(-10px) scale(1.02)";

    });

    photo.addEventListener("mouseleave", () => {

        photo.style.transform = "";

    });

});


/* =========================
   SPARKLE CLICK EFFECT
========================= */

document.addEventListener("click", (event) => {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✦";

    sparkle.style.position = "fixed";
    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";

    sparkle.style.color = "#f3a6d8";
    sparkle.style.fontSize = "25px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "9999";

    sparkle.style.animation = "sparkleOut 1s forwards";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1000);

});


const sparkleStyle = document.createElement("style");

sparkleStyle.innerHTML = `

@keyframes sparkleOut {

    0% {
        opacity: 1;
        transform: scale(0.5) rotate(0deg);
    }

    100% {
        opacity: 0;
        transform: translateY(-40px) scale(1.8) rotate(90deg);
    }

}

`;

document.head.appendChild(sparkleStyle);


/* =========================
   CONSOLE MESSAGE
========================= */

console.log(
    "✨ A little website made especially for Zar. Keep shining! ✨"
);
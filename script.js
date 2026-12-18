const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

// PLAY / PAUSE MUSIC

function toggleMusic() {

    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "♫ Music On";
    } else {
        music.pause();
        musicBtn.innerHTML = "♫ Music Off";
    }

}


// OPEN LOVE LETTER

function openLetter() {

    const letter = document.getElementById("letterContent");

    letter.classList.add("show");

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// CLOSE LOVE LETTER

function closeLetter(event) {

    event.stopPropagation();

    document.getElementById("letterContent")
        .classList.remove("show");

}


// FLOATING HEARTS

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 20 + 15) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);

}


// BIRTHDAY SURPRISE

function showSurprise() {

    const message =
        document.getElementById("surpriseMessage");

    message.classList.add("show");

    // Create multiple floating hearts

    for (let i = 0; i < 30; i++) {

        setTimeout(() => {
            createHeart();
        }, i * 150);

    }

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}
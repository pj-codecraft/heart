
const emojis = ["💋", "💕", "🧿", "💖", "💋", "🌸", "🌎"];
         

function createParticle() {

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.innerHTML =
        emojis[Math.floor(Math.random() * emojis.length)];

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.fontSize =
        (15 + Math.random() * 25) + "px";

    particle.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 8000);
}


// Continuous floating hearts

setInterval(createParticle, 400);


// Replay text animation

function replayAnimation() {

    const words = document.querySelectorAll(".word");

    words.forEach((word, index) => {

        word.style.animation = "none";

        void word.offsetWidth;

        word.style.animation =
            "textShow 0.8s " +
            (0.5 + index * 1) + "s forwards";

    });

    // Extra floating hearts

    for (let i = 0; i < 30; i++) {

        setTimeout(createParticle, i * 100);

    }

}

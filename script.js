
// ENVELOPE AND BIRTHDAY CARD

const envelope = document.getElementById("envelope");
const birthdayCard = document.getElementById("birthday-card");
const fullLetter = document.getElementById("full-letter");

// Open the envelope
envelope.addEventListener("click", function () {

    if (envelope.classList.contains("open")) {
        return;
    }

    envelope.classList.add("open");

    setTimeout(function () {
        birthdayCard.classList.add("show");

        birthdayCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 1100);

});

// Open the full birthday letter
birthdayCard.addEventListener("click", function () {

    if (fullLetter.classList.contains("show")) {
        return;
    }

    // Hide the small card
    birthdayCard.style.display = "none";

    // Reveal the full letter
    fullLetter.classList.add("show");
    letterFeedback.style.display = "block";

    setTimeout(function () {
        fullLetter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 200);

});
// LETTER FEEDBACK BUTTONS

const noButton = document.getElementById("no-button");
const yesButton = document.getElementById("yes-button");
const letterFeedback = document.getElementById("letter-feedback");
const celebrationCard = document.getElementById("celebration-card");

const noMessages = [
    "Are you sure?",
    "Think about it for a sec.",
    "Are you REALLY sure?",
    "STOP IT!",
    "YOU WILL REGRET THIS!"
];

let noClicks = 0;

noButton.addEventListener("click", function () {
    if (noClicks < noMessages.length) {
        noButton.textContent = noMessages[noClicks];
        noClicks++;
    } else {
        noButton.style.display = "none";
        yesButton.style.margin = "0 auto";
    }
});

// YES BUTTON
yesButton.addEventListener("click", function () {
    fullLetter.style.display = "none";
    letterFeedback.style.display = "none";
    celebrationCard.style.display = "flex";

    createConfetti();
});

// CONFETTI
function createConfetti() {
    const colors = ["#d9a6a6", "#fff0df", "#702e3b", "#b69a67", "#bc8589"];

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement("span");
        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 2 + "s";
        piece.style.animationDuration = (3 + Math.random() * 3) + "s";

        celebrationCard.appendChild(piece);
    }
}


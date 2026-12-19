
/* =====================================
   FOR MY GIRL ❤️
   COMPLETE WEBSITE JAVASCRIPT
===================================== */

// SECRET ANSWERS

const SECRET_PASSWORD = "BURIT";

const MONTHSARY_DATE = "2023-11-12";

const FAVORITE_FOODS = [
    "porkchop",
    "pork chop"
];


// PAGE NAVIGATION

function showPage(pageId) {

    const pages = [
        "welcomePage",
        "passwordPage",
        "monthsaryPage",
        "foodPage",
        "lovePage",
        "galleryPage",
        "letterPage",
        "reasonsPage",
        "surprisePage"
    ];

    pages.forEach(function(id) {

        const page = document.getElementById(id);

        if (page) {
            page.classList.add("hidden");
        }

    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.remove("hidden");

        selectedPage.style.animation = "none";
        selectedPage.offsetHeight;
        selectedPage.style.animation = "";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


// CLEAR MESSAGES

function clearMessages() {

    document.querySelectorAll(".message").forEach(function(message) {
        message.textContent = "";
    });

}


// START QUIZ

function startQuiz() {

    clearMessages();

    showPage("passwordPage");

}


// CHECK PASSWORD

function checkPassword() {

    const input = document.getElementById("passwordInput");
    const message = document.getElementById("passwordMessage");

    const password = input.value.trim();

    if (password === "") {

        message.textContent = "Enter our secret password, baby! 🥺";
        return;

    }

    if (password.toUpperCase() === SECRET_PASSWORD) {

        message.textContent = "CORRECT! You know our secret! ❤️";

        setTimeout(function() {

            input.value = "";
            showPage("monthsaryPage");

        }, 1000);

    } else {

        message.textContent = "Wrong password, my love! Try again 🥺";

        input.value = "";

    }

}


// CHECK MONTHSARY

function checkMonthsary() {

    const input = document.getElementById("monthsaryInput");
    const message = document.getElementById("monthsaryMessage");

    const date = input.value;

    if (date === "") {

        message.textContent = "Enter our special day, baby! 🥺";
        return;

    }

    if (date === MONTHSARY_DATE) {

        message.textContent = "YAYYY! You remembered our special day! 💗";

        setTimeout(function() {

            input.value = "";
            showPage("foodPage");

        }, 1200);

    } else {

        message.textContent = "Wrong date, baby! Try again 🥺💕";

    }

}


// CHECK FAVORITE FOOD

function checkFood() {

    const input = document.getElementById("foodInput");
    const message = document.getElementById("foodMessage");

    const food = input.value.trim().toLowerCase();

    if (food === "") {

        message.textContent = "Answer this one, baby! 🥺";
        return;

    }

    if (FAVORITE_FOODS.includes(food)) {

        message.textContent = "YOU GOT IT RIGHT! I LOVE YOU! ❤️";

        setTimeout(function() {

            input.value = "";
            showPage("lovePage");

        }, 1500);

    } else {

        message.textContent = "WRONGGG! 😭 Try again, my love! ❤️";

        input.value = "";

    }

}


// OPEN SECRET LETTER

function openLetter() {

    const secretMessage = document.getElementById("secretMessage");

    const envelope = document.querySelector(".envelope");

    if (!secretMessage) return;

    if (!secretMessage.classList.contains("hidden")) {
        return;
    }

    secretMessage.classList.remove("hidden");

    if (envelope) {
        envelope.style.display = "none";
    }

    setTimeout(function() {

        secretMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);

}


// RESTART WEBSITE

function restartWebsite() {

    clearMessages();

    const secretMessage = document.getElementById("secretMessage");
    const envelope = document.querySelector(".envelope");

    if (secretMessage) {
        secretMessage.classList.add("hidden");
    }

    if (envelope) {
        envelope.style.display = "block";
    }

    showPage("welcomePage");

}


// ENTER KEY SUPPORT

document.addEventListener("DOMContentLoaded", function() {

    const passwordInput = document.getElementById("passwordInput");
    const monthsaryInput = document.getElementById("monthsaryInput");
    const foodInput = document.getElementById("foodInput");

    passwordInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkPassword();
        }
    });

    monthsaryInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkMonthsary();
        }
    });

    foodInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkFood();
        }
    });

    showPage("welcomePage");

});


// FLOATING HEARTS

function createFloatingHeart() {

    const heart = document.createElement("div");

    const heartTypes = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "💘",
        "💞",
        "🌸"
    ];

    heart.textContent =
        heartTypes[Math.floor(Math.random() * heartTypes.length)];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-40px";

    heart.style.fontSize = Math.random() * 15 + 15 + "px";

    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";
    heart.style.opacity = "0.8";

    heart.style.transition =
        "transform 6s linear, opacity 6s linear";

    document.body.appendChild(heart);

    requestAnimationFrame(function() {

        heart.style.transform =
            `translateY(-${window.innerHeight + 100}px) rotate(360deg)`;

        heart.style.opacity = "0";

    });

    setTimeout(function() {
        heart.remove();
    }, 6100);

}

setInterval(createFloatingHeart, 1500);


// CONSOLE MESSAGE

console.log(
    "%c FOR MY GIRL ❤️ ",
    "background: #ffe4ec; color: #d63384; font-size: 22px; padding: 15px; border-radius: 10px;"
);

console.log(
    "%c Made with love, just for you. 💗 ",
    "color: #e75480; font-size: 15px;"
);

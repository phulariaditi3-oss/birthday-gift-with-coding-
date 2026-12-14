// ==================================
// Tanuja Birthday Surprise Website
// ==================================

// FRIEND DETAILS
const FRIEND_NAME = "Tanuja";
const SECRET_PASSWORD = "1234";


// ==================================
// 1. CHANGE SCREEN
// ==================================

function nextScreen(number) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.classList.remove("active");
    });

    const next = document.getElementById("screen" + number);

    if (next) {
        next.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==================================
// 2. PASSWORD UNLOCK
// ==================================

function unlock() {

    const passwordInput =
        document.getElementById("password");

    const error =
        document.getElementById("error");

    if (!passwordInput || !error) return;

    if (passwordInput.value === SECRET_PASSWORD) {

        error.innerText = "";

        nextScreen(2);

    } else {

        error.innerText =
            "Wrong password! Try again 💗";

        passwordInput.value = "";
        passwordInput.focus();
    }
}


// ENTER KEY PASSWORD
document.addEventListener("DOMContentLoaded", function() {

    const passwordInput =
        document.getElementById("password");

    if (passwordInput) {

        passwordInput.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {
                unlock();
            }

        });

    }

});


// ==================================
// 3. BALLOON POPPING
// ==================================

let popped = 0;

function popBalloon(balloon) {

    if (!balloon ||
        balloon.classList.contains("popped")) {
        return;
    }

    // Hide clicked balloon
    balloon.classList.add("popped");

    popped++;

    const balloonText =
        document.getElementById("balloonText");

    const balloonButton =
        document.getElementById("balloonButton");

    if (balloonText) {

        balloonText.innerText =
            popped + " out of 4 balloons popped! 🎈";

    }

    // All balloons popped
    if (popped === 4) {

        if (balloonText) {

            balloonText.innerText =
                "Yay! All balloons popped! 💗";

        }

        if (balloonButton) {

            balloonButton.classList.remove("hidden");

        }

    }

}


// ==================================
// 4. CAKE SURPRISE
// ==================================

function blowCandle() {

    const cake =
        document.getElementById("cake");

    const wishText =
        document.getElementById("wishText");

    const cakeButton =
        document.getElementById("cakeButton");

    if (cake) {
        cake.innerText = "🍰";
    }

    if (wishText) {

        wishText.innerText =
            "Your wish is on its way! ✨💗";

    }

    if (cakeButton) {

        cakeButton.classList.remove("hidden");

    }

}


// ==================================
// 5. IMAGE ERROR HANDLING
// ==================================

function imageError(img) {

    const message =
        document.createElement("div");

    message.className = "image-error";

    message.innerText =
        "Photo not found! Please check image name.";

    img.replaceWith(message);

}


// ==================================
// 6. RESTART WEBSITE
// ==================================

function restartWebsite() {

    // Reset balloons
    popped = 0;

    document.querySelectorAll(".balloon").forEach(function(balloon) {

        balloon.classList.remove("popped");

    });

    // Reset balloon message
    const balloonText =
        document.getElementById("balloonText");

    if (balloonText) {

        balloonText.innerText =
            "4 balloons are waiting!";

    }

    // Hide next button
    const balloonButton =
        document.getElementById("balloonButton");

    if (balloonButton) {

        balloonButton.classList.add("hidden");

    }

    // Reset cake
    const cake =
        document.getElementById("cake");

    if (cake) {
        cake.innerText = "🎂";
    }

    const wishText =
        document.getElementById("wishText");

    if (wishText) {

        wishText.innerText =
            "Close your eyes and make a wish!";

    }

    const cakeButton =
        document.getElementById("cakeButton");

    if (cakeButton) {

        cakeButton.classList.add("hidden");

    }

    // Reset password
    const password =
        document.getElementById("password");

    if (password) {
        password.value = "";
    }

    // Return to first page
    nextScreen(1);

}
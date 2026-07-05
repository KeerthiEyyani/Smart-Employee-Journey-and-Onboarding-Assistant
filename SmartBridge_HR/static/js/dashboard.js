// Dashboard JavaScript

document.addEventListener("DOMContentLoaded", function () {

    updateProgress();

    loadCurrentDate();

    loadGreeting();

});

// ----------------------------
// Progress Circle Animation
// ----------------------------

function updateProgress() {

    let progressElement = document.getElementById("progressValue");

    if (!progressElement) return;

    let progress = parseInt(progressElement.innerText);

    let current = 0;

    let interval = setInterval(function () {

        if (current >= progress) {

            clearInterval(interval);

        } else {

            current++;

            progressElement.innerText = current + "%";

        }

    }, 20);

}

// ----------------------------
// Greeting
// ----------------------------

function loadGreeting() {

    let hour = new Date().getHours();

    let greeting = "";

    if (hour < 12) {

        greeting = "🌞 Good Morning";

    } else if (hour < 17) {

        greeting = "☀️ Good Afternoon";

    } else {

        greeting = "🌙 Good Evening";

    }

    let element = document.getElementById("greeting");

    if (element) {

        element.innerHTML = greeting;

    }

}

// ----------------------------
// Current Date
// ----------------------------

function loadCurrentDate() {

    let date = new Date();

    let options = {

        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"

    };

    let today = date.toLocaleDateString("en-US", options);

    let element = document.getElementById("todayDate");

    if (element) {

        element.innerHTML = today;

    }

}

// ----------------------------
// Complete Task
// ----------------------------

function completeTask(button) {

    button.innerHTML = "Completed ✅";

    button.style.background = "green";

    button.disabled = true;

}

// ----------------------------
// Notification
// ----------------------------

function showNotification(message) {

    alert(message);

}

// ----------------------------
// Logout Confirmation
// ----------------------------

function logoutConfirm() {

    let result = confirm("Are you sure you want to logout?");

    if (result) {

        window.location.href = "/logout";

    }

}
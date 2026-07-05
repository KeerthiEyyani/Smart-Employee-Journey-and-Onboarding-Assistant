// =============================
// OnboardAI - app.js
// =============================

document.addEventListener("DOMContentLoaded", function () {

    console.log("OnboardAI Loaded Successfully");

    welcomeMessage();

});

// ----------------------------
// Welcome Message
// ----------------------------

function welcomeMessage() {

    console.log("Welcome to Smart Employee Journey & Onboarding Assistant");

}

// ----------------------------
// Sidebar Active Menu
// ----------------------------

const menuItems = document.querySelectorAll(".sidebar ul li a");

menuItems.forEach(item => {

    item.addEventListener("click", function () {

        menuItems.forEach(link => {

            link.classList.remove("active");

        });

        this.classList.add("active");

    });

});

// ----------------------------
// Dark Mode Toggle
// ----------------------------

function toggleTheme() {

    document.body.classList.toggle("dark-mode");

}

// ----------------------------
// Search Function
// ----------------------------

function searchCards() {

    let input = document
        .getElementById("search")
        .value
        .toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        let text = card.innerText.toLowerCase();

        if (text.includes(input)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

// ----------------------------
// Toast Notification
// ----------------------------

function showToast(message) {

    let toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(function () {

        toast.remove();

    }, 3000);

}

// ----------------------------
// Loader
// ----------------------------

function showLoader() {

    let loader = document.getElementById("loader");

    if (loader) {

        loader.style.display = "block";

    }

}

function hideLoader() {

    let loader = document.getElementById("loader");

    if (loader) {

        loader.style.display = "none";

    }

}

// ----------------------------
// Progress Bar
// ----------------------------

function updateProgressBar(progress) {

    let bar = document.getElementById("progress-bar");

    let text = document.getElementById("progress-text");

    if (bar) {

        bar.style.width = progress + "%";

    }

    if (text) {

        text.innerHTML = progress + "% Completed";

    }

}

// ----------------------------
// Confirmation
// ----------------------------

function confirmAction(message) {

    return confirm(message);

}

// ----------------------------
// Logout
// ----------------------------

function logout() {

    if (confirm("Do you want to logout?")) {

        window.location.href = "/logout";

    }

}

// ----------------------------
// Auto Clock
// ----------------------------

function updateClock() {

    let clock = document.getElementById("clock");

    if (clock) {

        let now = new Date();

        clock.innerHTML = now.toLocaleTimeString();

    }

}

setInterval(updateClock, 1000);

// ----------------------------
// Employee Search
// ----------------------------

function employeeSearch() {

    let input = document
        .getElementById("employeeSearch")
        .value
        .toLowerCase();

    let rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {

        let text = row.innerText.toLowerCase();

        if (text.includes(input)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}
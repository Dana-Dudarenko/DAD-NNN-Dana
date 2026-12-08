
/* LANGUAGE SWITCHING */

const languageButton = document.getElementById("languageButton");

let currentLanguage = "en";


languageButton.addEventListener("click", function () {

    if (currentLanguage === "en") {
        currentLanguage = "uk";
        languageButton.textContent = "ENG";
    } else {
        currentLanguage = "en";
        languageButton.textContent = "UA";
    }

    // Change the website language
    document.documentElement.lang = currentLanguage;

    // Update all translated elements
    const translatedElements = document.querySelectorAll("[data-en]");

    translatedElements.forEach(function (element) {

        element.textContent = element.getAttribute(
            "data-" + currentLanguage
        );

    });

});


/* DROPDOWN MENUS */

const navItems = document.querySelectorAll(".nav-item");


navItems.forEach(function (item) {

    const button = item.querySelector(".nav-button");

    button.addEventListener("click", function () {

        const isAlreadyOpen = item.classList.contains("open");

        // Close all other menus
        navItems.forEach(function (otherItem) {

            otherItem.classList.remove("open");

            otherItem.querySelector(".nav-button")
                .setAttribute("aria-expanded", "false");

        });


        // Toggle the selected menu
        if (!isAlreadyOpen) {

            item.classList.add("open");

            button.setAttribute("aria-expanded", "true");

        }

    });

});


/* CLOSE DROPDOWNS WHEN CLICKING OUTSIDE */

document.addEventListener("click", function (event) {

    if (!event.target.closest(".nav-item")) {

        navItems.forEach(function (item) {

            item.classList.remove("open");

            item.querySelector(".nav-button")
                .setAttribute("aria-expanded", "false");

        });

    }

});


/* CLOSE DROPDOWNS WITH ESCAPE */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navItems.forEach(function (item) {

            item.classList.remove("open");

            item.querySelector(".nav-button")
                .setAttribute("aria-expanded", "false");

        });

    }

});


/* CLOSE MENU AFTER CLICKING A LINK */

const dropdownLinks = document.querySelectorAll(".dropdown a");

dropdownLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navItems.forEach(function (item) {

            item.classList.remove("open");

            item.querySelector(".nav-button")
                .setAttribute("aria-expanded", "false");

        });

    });

});

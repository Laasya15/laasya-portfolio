// ========================================
// GET ELEMENTS
// ========================================

const menuButton = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");


// ========================================
// MOBILE MENU TOGGLE
// ========================================

menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// ========================================
// CLOSE MENU AFTER CLICKING A NAV LINK
// ========================================

const links = document.querySelectorAll(".nav-links a");


links.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


// ========================================
// ACTIVE NAVIGATION LINK ON SCROLL
// ========================================

const sections = document.querySelectorAll("section");


window.addEventListener("scroll", () => {

    let currentSection = "";


    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;


        if (

            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight

        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    links.forEach((link) => {

        link.classList.remove("active");


        if (

            link.getAttribute("href") ===
            "#" + currentSection

        ) {

            link.classList.add("active");

        }

    });

});


// ========================================
// PAGE LOADED
// ========================================

console.log(
    "S Laasya Portfolio Loaded Successfully"
);
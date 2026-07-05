/*==================================================
                EMS STORE JAVASCRIPT
====================================================

    This file controls all interactive behavior:
    - Cart system
    - Mobile navigation
    - UI effects
====================================================*/


// Wait until the DOM is fully loaded before running JS
document.addEventListener("DOMContentLoaded", function () {

    /*========================================
                CART SYSTEM
    ========================================*/

    // Select cart counter in header
    const cartCount = document.querySelector(".cart span");

    // Start cart value at 0
    let count = 0;

    // Select all "Add to Cart" buttons
    const buttons = document.querySelectorAll(".card button");

    // Loop through each button and attach click event
    buttons.forEach(button => {

        button.addEventListener("click", function () {

            // Increase cart count
            count++;

            // Update UI
            cartCount.textContent = count;

            // Button feedback effect
            button.textContent = "Added ✓";

            button.style.background = "#2ecc71";

            // Reset button after 1 second
            setTimeout(() => {

                button.textContent = "Add To Cart";

                button.style.background = "";

            }, 1000);

        });

    });



    /*========================================
            MOBILE NAVIGATION (BASIC)
    ========================================*/

    // We will create a simple mobile menu toggle
    // even though nav is hidden in CSS on mobile

    const nav = document.querySelector("nav ul");

    const header = document.querySelector("header");

    // Create hamburger button dynamically
    const hamburger = document.createElement("div");

    hamburger.classList.add("hamburger");

    hamburger.innerHTML = "☰";

    header.appendChild(hamburger);

    // Toggle menu on click
    hamburger.addEventListener("click", function () {

        if (nav.style.display === "flex") {

            nav.style.display = "none";

        } else {

            nav.style.display = "flex";

            nav.style.flexDirection = "column";

            nav.style.position = "absolute";

            nav.style.top = "80px";

            nav.style.right = "10%";

            nav.style.background = "#fff";

            nav.style.padding = "20px";

            nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";

        }

    });



});
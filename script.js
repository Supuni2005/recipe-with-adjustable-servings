
/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

const decreaseButton = document.getElementById("decrease-servings");
const increaseButton = document.getElementById("increase-servings");

const servingCount = document.getElementById("serving-count");
const servingAnnouncement = document.getElementById("serving-announcement");

const ingredientItems = document.querySelectorAll("[data-base]");

const sectionTabs = document.querySelectorAll("[data-panel-switch]");

const ingredientsPanel = document.getElementById("ingredients");
const methodPanel = document.getElementById("method");


/* =========================================
   2. SERVING SETTINGS
========================================= */

// Original recipe serves 2 people.

const originalServings = 2;

// Minimum and maximum servings.

const minimumServings = 1;
const maximumServings = 10;

// Current selected servings.

let currentServings = originalServings;


/* =========================================
   3. FORMAT QUANTITIES
========================================= */

function formatQuantity(quantity) {

    if (Number.isInteger(quantity)) {
        return quantity.toString();
    }

    return Number(quantity.toFixed(2)).toString();

}


/* =========================================
   4. UPDATE INGREDIENT QUANTITIES
========================================= */

function updateIngredients() {

    ingredientItems.forEach((ingredient) => {

        // Get original quantity from HTML.

        const baseQuantity = Number(ingredient.dataset.base);

        // Get measurement unit.

        const unit = ingredient.dataset.unit;

        // Calculate new quantity.

        const newQuantity =
            (baseQuantity / originalServings) * currentServings;

        // Format quantity.

        const formattedQuantity = formatQuantity(newQuantity);

        // Handle singular and plural units.

        let displayUnit = unit;

        if (unit === "cloves") {

            displayUnit = newQuantity === 1 ? "clove" : "cloves";

        }

        // Display updated quantity.

        ingredient.textContent = `${formattedQuantity} ${displayUnit}`;

    });

}


/* =========================================
   5. UPDATE SERVING DISPLAY
========================================= */

function updateServingDisplay() {

    // Update serving number.

    servingCount.textContent = currentServings;

    // Disable buttons at minimum and maximum.

    decreaseButton.disabled =
        currentServings <= minimumServings;

    increaseButton.disabled =
        currentServings >= maximumServings;

    // Update all ingredient quantities.

    updateIngredients();

}


/* =========================================
   6. CHANGE SERVINGS
========================================= */

function changeServings(amount) {

    const newServings = currentServings + amount;

    // Prevent invalid serving values.

    if (
        newServings < minimumServings ||
        newServings > maximumServings
    ) {
        return;
    }

    // Update current serving count.

    currentServings = newServings;

    // Refresh website quantities.

    updateServingDisplay();

  // Announce updated quantities to screen readers.

const updatedIngredients = Array.from(ingredientItems)
    .map((ingredient) => {
        return `${ingredient.previousElementSibling.textContent}: ${ingredient.textContent}`;
    })
    .join(". ");

servingAnnouncement.textContent =
    `Recipe updated for ${currentServings} ${
        currentServings === 1 ? "serving" : "servings"
    }. Updated ingredients: ${updatedIngredients}.`;  

}


/* =========================================
   7. SERVING BUTTON EVENTS
========================================= */

decreaseButton.addEventListener("click", () => {

    changeServings(-1);

});


increaseButton.addEventListener("click", () => {

    changeServings(1);

});


/* =========================================
   8. MOBILE SECTION NAVIGATION
========================================= */

function showRecipeSection(sectionName) {

    const isMobile =
        window.matchMedia("(max-width: 600px)").matches;

    const showIngredients = sectionName === "ingredients";

    // Desktop: Show both sections.

    ingredientsPanel.hidden = false;
    methodPanel.hidden = false;

    // Mobile: Show only the selected section.

    if (isMobile) {

        ingredientsPanel.hidden = !showIngredients;

        methodPanel.hidden = showIngredients;

    }

    // Update selected tab appearance and accessibility state.

    sectionTabs.forEach((tab) => {

        const isSelected =
            tab.dataset.panelSwitch === sectionName;

        tab.classList.toggle("active", isSelected);

        tab.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

    });

}


/* =========================================
   9. MOBILE TAB BUTTON EVENTS
========================================= */

sectionTabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        showRecipeSection(tab.dataset.panelSwitch);

    });

});


/* =========================================
   10. RESPONSIVE SCREEN CHANGES
========================================= */

window.addEventListener("resize", () => {

    const activeTab = document.querySelector(
        ".section-tab[aria-pressed='true']"
    );

    if (activeTab) {

        showRecipeSection(activeTab.dataset.panelSwitch);

    }

});


/* =========================================
   11. INITIALIZE WEBSITE
========================================= */

// Display original quantities.

updateServingDisplay();

// Show ingredients first on mobile.

showRecipeSection("ingredients");


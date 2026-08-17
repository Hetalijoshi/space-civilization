// ========================================
// SPACE CIVILIZATION - MISSION SYSTEM
// ========================================

// Current mission locations
const missionLocations = [
    "Earth",
    "Moon",
    "Mars",
    "Asteroid Belt",
    "Black Hole",
    "Alien Planet",
    "Future Civilization",
    "Earth"
];


// Get current page
const currentPage =
    window.location.pathname.split("/").pop();


// Decide current location
let currentLocation = "Earth";

if (currentPage.includes("moon")) {
    currentLocation = "Moon";
}

else if (currentPage.includes("mars")) {
    currentLocation = "Mars";
}

else if (currentPage.includes("asteroid")) {
    currentLocation = "Asteroid Belt";
}

else if (currentPage.includes("blackhole")) {
    currentLocation = "Black Hole";
}

else if (currentPage.includes("alien")) {
    currentLocation = "Alien Planet";
}

else if (currentPage.includes("future")) {
    currentLocation = "Future Civilization";
}

else if (currentPage.includes("return")) {
    currentLocation = "Earth";
}


// Find current mission position
let currentIndex =
    missionLocations.indexOf(currentLocation);


// Calculate progress
let progress = 0;

if (currentIndex >= 0) {

    progress =
        Math.round(
            (currentIndex /
            (missionLocations.length - 1)) * 100
        );

}


// ========================================
// CREATE MISSION HUD
// ========================================

const hud = document.createElement("div");

hud.className = "mission-hud";

hud.innerHTML = `

    <div class="hud-header">

        <span>🚀 MISSION 07</span>

        <span>${progress}%</span>

    </div>


    <div class="hud-location">

        📍 ${currentLocation}

    </div>


    <div class="hud-progress">

        <div
            class="hud-progress-bar"
            style="width:${progress}%">
        </div>

    </div>


    <div class="hud-stats">

        <div>

            <span>FUEL</span>

            <strong>82%</strong>

        </div>


        <div>

            <span>OXYGEN</span>

            <strong>91%</strong>

        </div>


        <div>

            <span>COMMS</span>

            <strong>94%</strong>

        </div>

    </div>

`;


// Add HUD to page
document.body.appendChild(hud);

// ===== ACHIEVEMENTS =====

const achievements = {
    "Earth": "🌍 Earth Explorer",
    "Moon": "🌙 Moon Pioneer",
    "Mars": "🔴 Mars Pioneer",
    "Asteroid Belt": "☄️ Deep Space Explorer",
    "Black Hole": "🕳️ Black Hole Survivor",
    "Alien Planet": "👽 First Contact",
    "Future Civilization": "🤖 Future Human"
};

let unlocked =
    JSON.parse(localStorage.getItem("achievements")) || [];

if (!unlocked.includes(currentLocation)) {

    unlocked.push(currentLocation);

    localStorage.setItem(
        "achievements",
        JSON.stringify(unlocked)
    );

    showAchievement(
        achievements[currentLocation]
    );
}


// ===== POPUP =====

function showAchievement(name) {

    const popup = document.createElement("div");

    popup.className = "achievement-popup";

    popup.innerHTML = `
        🏆 ACHIEVEMENT UNLOCKED
        <br>
        <strong>${name}</strong>
    `;

    document.body.appendChild(popup);

    setTimeout(() => {
        popup.classList.add("show");
    }, 100);

    setTimeout(() => {
        popup.remove();
    }, 4000);
}
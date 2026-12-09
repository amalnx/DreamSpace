
// DREAMSPACE - ACHIEVEMENT SYSTEM

const achievementGrid = document.getElementById("achievementGrid");


// Achievement list
const achievements = [

    {
        id: "firstThought",
        icon: "🌱",
        title: "First Thought",
        description: "Save your very first journal entry.",
        condition: () => getEntries().length >= 1
    },

    {
        id: "starCollector",
        icon: "⭐",
        title: "Star Collector",
        description: "Collect 20 stars in your universe.",
        condition: () => getStars() >= 20
    },

    {
        id: "moonExplorer",
        icon: "🌙",
        title: "Moon Explorer",
        description: "Unlock the Moon by collecting 20 stars.",
        condition: () => getStars() >= 20
    },

    {
        id: "dreamKeeper",
        icon: "💜",
        title: "Dream Keeper",
        description: "Save 10 journal entries.",
        condition: () => getEntries().length >= 10
    },

    {
        id: "moodMaster",
        icon: "♡",
        title: "Mood Master",
        description: "Complete 7 mood check-ins.",
        condition: () => getMoods().length >= 7
    },

    {
        id: "dreamPlanet",
        icon: "🪐",
        title: "Dream Planet",
        description: "Unlock the Dream Planet with 50 stars.",
        condition: () => getStars() >= 50
    },

    {
        id: "goldenUniverse",
        icon: "✨",
        title: "Golden Universe",
        description: "Collect 100 stars and unlock every planet.",
        condition: () => getStars() >= 100
    }

];


// Get saved data
function getEntries() {

    return JSON.parse(
        localStorage.getItem("dreamEntries")
    ) || [];

}


function getMoods() {

    return JSON.parse(
        localStorage.getItem("moodEntries")
    ) || [];

}


function getStars() {

    return Number(
        localStorage.getItem("dreamStars")
    ) || 0;

}


// Display achievements
function displayAchievements() {

    achievementGrid.innerHTML = "";

    achievements.forEach(achievement => {

        const isUnlocked = achievement.condition();

        const card = document.createElement("div");

        card.className = isUnlocked
            ? "achievement-card unlocked"
            : "achievement-card locked";


        // Achievement icon
        const icon = document.createElement("div");

        icon.className = "achievement-icon";

        icon.textContent = achievement.icon;


        // Achievement title
        const title = document.createElement("h3");

        title.textContent = achievement.title;


        // Description
        const description = document.createElement("p");

        description.textContent = achievement.description;


        // Status
        const status = document.createElement("span");

        status.className = "achievement-status";

        status.textContent = isUnlocked
            ? "✓ Unlocked"
            : "🔒 Locked";


        card.appendChild(icon);

        card.appendChild(title);

        card.appendChild(description);

        card.appendChild(status);


        achievementGrid.appendChild(card);

    });

}


// Refresh achievements
function updateAchievements() {

    displayAchievements();

}


// Display when page loads
displayAchievements();


// Automatically refresh when journal changes
window.addEventListener("journalUpdated", updateAchievements);

window.addEventListener("storage", updateAchievements);

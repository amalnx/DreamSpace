/* =================================
   DREAMSPACE - DAILY CHALLENGES
================================= */

// Daily challenge collection
const dailyChallengePool = [
    {
        id: 1,
        icon: "📖",
        title: "Write Your Thoughts",
        description: "Write something in your Dream Journal."
    },
    {
        id: 2,
        icon: "😊",
        title: "Check Your Mood",
        description: "Take a moment to record your mood."
    },
    {
        id: 3,
        icon: "🌠",
        title: "Dream Big",
        description: "Add a new goal to your Dream Goals."
    },
    {
        id: 4,
        icon: "✨",
        title: "Positive Thinking",
        description: "Write down one thing you are grateful for."
    },
    {
        id: 5,
        icon: "🌙",
        title: "Take a Break",
        description: "Spend five minutes relaxing."
    },
    {
        id: 6,
        icon: "💜",
        title: "Self Love",
        description: "Write one positive thing about yourself."
    },
    {
        id: 7,
        icon: "🎯",
        title: "Focus on Your Goals",
        description: "Review one of your existing goals."
    },
    {
        id: 8,
        icon: "🌻",
        title: "Spread Positivity",
        description: "Do something kind for someone today."
    },
    {
        id: 9,
        icon: "📚",
        title: "Learn Something New",
        description: "Spend some time learning something interesting."
    }
];

const challengeStorageKey = "dreamDailyChallenges";

// Get today's date
function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Generate three challenges for today
function generateDailyChallenges(date) {

    const dateNumber = Number(date.replaceAll("-", ""));

    const shuffled = [...dailyChallengePool];

    let seed = dateNumber;

    for (let i = shuffled.length - 1; i > 0; i--) {

        seed = (seed * 9301 + 49297) % 233280;

        const j = Math.floor((seed / 233280) * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, 3).map(challenge => challenge.id);
}

// Load or create today's challenge data
function getChallengeData() {

    const today = getTodayDate();

    let data = JSON.parse(
        localStorage.getItem(challengeStorageKey)
    );

    if (!data || data.date !== today) {

        data = {
            date: today,
            challengeIds: generateDailyChallenges(today),
            completedIds: [],
            rewardClaimed: false
        };

        saveChallengeData(data);
    }

    return data;
}

// Save challenge data
function saveChallengeData(data) {
    localStorage.setItem(
        challengeStorageKey,
        JSON.stringify(data)
    );
}

// Award stars
function awardChallengeStars(amount) {

    let stars = Number(
        localStorage.getItem("dreamStars") || 0
    );

    stars += amount;

    localStorage.setItem("dreamStars", stars);

    // Refresh existing statistics
    if (typeof updateStats === "function") {
        updateStats();
    }

    // Refresh achievements if they listen for journal updates
    document.dispatchEvent(new Event("journalUpdated"));

    document.dispatchEvent(
        new CustomEvent("dreamStarsUpdated", {
            detail: { stars: stars }
        })
    );
}

// Complete a challenge
function completeChallenge(id) {

    const data = getChallengeData();

    // Prevent duplicate rewards
    if (data.completedIds.includes(id)) {
        return;
    }

    data.completedIds.push(id);

    saveChallengeData(data);

    // Give 3 stars
    awardChallengeStars(3);

    // Check if all challenges are completed
    if (
        data.completedIds.length === 3 &&
        !data.rewardClaimed
    ) {

        data.rewardClaimed = true;

        saveChallengeData(data);

        // Daily completion bonus
        awardChallengeStars(5);

        alert("Amazing! You completed all today's challenges! ⭐ +5 Bonus Stars!");
    }

    renderChallenges();
}

// Render challenges
function renderChallenges() {

    const challengeList = document.getElementById("challengeList");

    if (!challengeList) return;

    const data = getChallengeData();

    challengeList.innerHTML = "";

    data.challengeIds.forEach(id => {

        const challenge = dailyChallengePool.find(
            item => item.id === id
        );

        if (!challenge) return;

        const completed = data.completedIds.includes(id);

        const card = document.createElement("div");

        card.className = `challenge-item ${completed ? "completed" : ""}`;

        const icon = document.createElement("span");
        icon.className = "challenge-icon";
        icon.textContent = challenge.icon;

        const info = document.createElement("div");
        info.className = "challenge-info";

        const title = document.createElement("h3");
        title.textContent = challenge.title;

        const description = document.createElement("p");
        description.textContent = challenge.description;

        info.appendChild(title);
        info.appendChild(description);

        const button = document.createElement("button");

        button.className = "challenge-complete-btn";

        if (completed) {
            button.textContent = "✓ Completed";
            button.disabled = true;
        } else {
            button.textContent = "Complete";
            button.addEventListener("click", () => {
                completeChallenge(id);
            });
        }

        card.appendChild(icon);
        card.appendChild(info);
        card.appendChild(button);

        challengeList.appendChild(card);
    });

    updateChallengeProgress(data);
}

// Update progress bar
function updateChallengeProgress(data) {

    const completed = data.completedIds.length;

    const total = 3;

    const percentage = (completed / total) * 100;

    const progressText = document.getElementById(
        "challengeProgressText"
    );

    const progressFill = document.getElementById(
        "challengeProgressFill"
    );

    const rewardMessage = document.getElementById(
        "challengeReward"
    );

    if (progressText) {
        progressText.textContent =
            `${completed} / ${total} completed`;
    }

    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }

    if (rewardMessage) {

        if (completed === total) {
            rewardMessage.textContent =
                "🌟 Amazing! You completed today's challenges! Come back tomorrow for more.";
        } else {
            rewardMessage.textContent =
                `✦ Complete all challenges to earn your daily reward! (${total - completed} remaining)`;
        }
    }
}

// Initialize Daily Challenges
document.addEventListener("DOMContentLoaded", () => {
    renderChallenges();
});
// =====================================
// DREAMSPACE - TIME CAPSULE
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const titleInput = document.getElementById("capsuleTitle");
    const messageInput = document.getElementById("capsuleMessage");
    const dateInput = document.getElementById("capsuleDate");
    const sealButton = document.getElementById("sealCapsule");
    const capsuleList = document.getElementById("capsuleList");
    const emptyCapsules = document.getElementById("emptyCapsules");

    const STORAGE_KEY = "dreamTimeCapsules";

    // Set minimum date to today
    const today = new Date();
    const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    dateInput.min = todayString;

    // Load saved capsules
    let capsules = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    // Save capsules
    function saveCapsules() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(capsules));
    }

    // Format date
    function formatDate(date) {
        return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    }

    // Check whether capsule is unlocked
    function isUnlocked(capsule) {
        return todayString >= capsule.unlockDate;
    }

    // Calculate remaining days
    function getRemainingDays(date) {

        const target = new Date(date + "T00:00:00");
        const current = new Date(todayString + "T00:00:00");

        return Math.ceil((target - current) / (1000 * 60 * 60 * 24));
    }

    // Create a capsule
    function createCapsule() {

        const title = titleInput.value.trim();
        const message = messageInput.value.trim();
        const unlockDate = dateInput.value;

        if (!title || !message || !unlockDate) {
            alert("Please complete all fields before sealing your capsule.");
            return;
        }

        if (unlockDate < todayString) {
            alert("Please select today or a future date.");
            return;
        }

        const capsule = {
            id: Date.now(),
            title: title,
            message: message,
            unlockDate: unlockDate,
            createdAt: new Date().toISOString()
        };

        capsules.unshift(capsule);

        saveCapsules();
        renderCapsules();

        titleInput.value = "";
        messageInput.value = "";
        dateInput.value = "";

        alert("Your time capsule has been sealed! 💌");
    }

    // Delete a capsule
    function deleteCapsule(id) {

        const confirmed = confirm(
            "Are you sure you want to delete this time capsule?"
        );

        if (!confirmed) return;

        capsules = capsules.filter(capsule => capsule.id !== id);

        saveCapsules();
        renderCapsules();
    }

    // Display a capsule
    function renderCapsules() {

        capsuleList.innerHTML = "";

        if (capsules.length === 0) {
            capsuleList.appendChild(emptyCapsules);
            emptyCapsules.style.display = "block";
            return;
        }

        emptyCapsules.style.display = "none";

        capsules.forEach(capsule => {

            const unlocked = isUnlocked(capsule);

            const card = document.createElement("div");
            card.className = unlocked
                ? "capsule-card unlocked"
                : "capsule-card locked";

            const header = document.createElement("div");
            header.className = "capsule-card-header";

            const icon = document.createElement("span");
            icon.className = "capsule-icon";
            icon.textContent = unlocked ? "💌" : "🔒";

            const title = document.createElement("h3");
            title.textContent = capsule.title;

            header.append(icon, title);

            const date = document.createElement("p");
            date.className = "capsule-date";
            date.textContent = "Unlock date: " + formatDate(capsule.unlockDate);

            const content = document.createElement("div");
            content.className = "capsule-content";

            if (unlocked) {

                const message = document.createElement("p");
                message.className = "capsule-message";
                message.textContent = capsule.message;

                content.appendChild(message);

            } else {

                const remainingDays = getRemainingDays(capsule.unlockDate);

                const lockedMessage = document.createElement("p");
                lockedMessage.className = "capsule-locked-message";

                lockedMessage.textContent =
                    remainingDays === 0
                        ? "Your letter will unlock today! ✨"
                        : `${remainingDays} days until your message is revealed.`;

                content.appendChild(lockedMessage);
            }

            const deleteButton = document.createElement("button");
            deleteButton.className = "capsule-delete-btn";
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteCapsule(capsule.id);
            });

            card.append(header, date, content, deleteButton);

            capsuleList.appendChild(card);

        });
    }

    // Event listener
    sealButton.addEventListener("click", createCapsule);

    // Initial display
    renderCapsules();

});
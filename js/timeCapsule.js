// =====================================
// DREAMSPACE - SECRET TIME CAPSULE
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTS
    // =====================================

    const trigger = document.getElementById("timeCapsuleTrigger");
    const overlay = document.getElementById("capsuleOverlay");
    const closeButton = document.getElementById("closeCapsule");

    const titleInput = document.getElementById("capsuleTitle");
    const messageInput = document.getElementById("capsuleMessage");
    const dateInput = document.getElementById("capsuleDate");

    const sealButton = document.getElementById("sealCapsule");
    const capsuleList = document.getElementById("capsuleList");
    const emptyCapsules = document.getElementById("emptyCapsules");

    const STORAGE_KEY = "dreamTimeCapsules";

    let discoveryTimeout;

    // =====================================
    // DATE FUNCTIONS
    // =====================================

    function getTodayString() {
        const today = new Date();

        return [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");
    }

    dateInput.min = getTodayString();

    function formatDate(date) {
        return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    }

    function isUnlocked(capsule) {
        return getTodayString() >= capsule.unlockDate;
    }

    function getRemainingDays(date) {
        const target = new Date(date + "T00:00:00");
        const current = new Date(getTodayString() + "T00:00:00");

        return Math.ceil(
            (target - current) / (1000 * 60 * 60 * 24)
        );
    }

    // =====================================
    // LOCAL STORAGE
    // =====================================

    let capsules = [];

    try {
        capsules = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        console.error("Could not load time capsules:", error);
    }

    function saveCapsules() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(capsules));
    }

    // =====================================
    // SECRET DISCOVERY MESSAGE
    // =====================================

    function showDiscoveryMessage() {

        const existingToast = document.querySelector(".capsule-discovery-toast");

        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement("div");

        toast.className = "capsule-discovery-toast";
        toast.textContent = "You have good eyes! You found the Time Capsules! 💌";

        document.body.appendChild(toast);

        // Show the discovery message
        requestAnimationFrame(() => {
            toast.classList.add("show");
        });

        // Remove message after a short delay
        setTimeout(() => {
            toast.classList.remove("show");

            setTimeout(() => toast.remove(), 400);

        }, 1800);
    }

    // =====================================
    // OPEN TIME CAPSULE MODAL
    // =====================================

    function openCapsuleModal() {

        if (!overlay) return;

        overlay.classList.add("active");

        document.body.classList.add("capsule-modal-open");

        overlay.setAttribute("aria-hidden", "false");

        renderCapsules();
    }

    // =====================================
    // CLOSE TIME CAPSULE MODAL
    // =====================================

    function closeCapsuleModal() {

        if (!overlay) return;

        overlay.classList.remove("active");

        document.body.classList.remove("capsule-modal-open");

        overlay.setAttribute("aria-hidden", "true");
    }

    // =====================================
    // SECRET ENVELOPE BUTTON
    // =====================================

    trigger.addEventListener("click", () => {

        clearTimeout(discoveryTimeout);

        showDiscoveryMessage();

        discoveryTimeout = setTimeout(() => {
            openCapsuleModal();
        }, 1100);

    });

    // Close button
    closeButton.addEventListener("click", closeCapsuleModal);

    // Close when clicking outside the modal
    overlay.addEventListener("click", (event) => {

        if (event.target === overlay) {
            closeCapsuleModal();
        }

    });

    // Close with Escape key
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && overlay.classList.contains("active")) {
            closeCapsuleModal();
        }

    });

    // =====================================
    // CREATE TIME CAPSULE
    // =====================================

    function createCapsule() {

        const title = titleInput.value.trim();
        const message = messageInput.value.trim();
        const unlockDate = dateInput.value;

        if (!title || !message || !unlockDate) {
            alert("Please complete all fields before sealing your capsule.");
            return;
        }

        if (unlockDate < getTodayString()) {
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

    // =====================================
    // DELETE TIME CAPSULE
    // =====================================

    function deleteCapsule(id) {

        const confirmed = confirm(
            "Are you sure you want to delete this time capsule?"
        );

        if (!confirmed) return;

        capsules = capsules.filter(capsule => capsule.id !== id);

        saveCapsules();
        renderCapsules();
    }

    // =====================================
    // DISPLAY TIME CAPSULES
    // =====================================

    function renderCapsules() {

        capsuleList.innerHTML = "";

        if (capsules.length === 0) {

            if (emptyCapsules) {
                capsuleList.appendChild(emptyCapsules);
                emptyCapsules.style.display = "block";
            }

            return;
        }

        capsules.forEach(capsule => {

            const unlocked = isUnlocked(capsule);

            // Card
            const card = document.createElement("div");

            card.className = unlocked
                ? "capsule-card unlocked"
                : "capsule-card locked";

            // Header
            const header = document.createElement("div");
            header.className = "capsule-card-header";

            const icon = document.createElement("span");
            icon.className = "capsule-icon";
            icon.textContent = unlocked ? "💌" : "🔒";

            const title = document.createElement("h3");
            title.textContent = capsule.title;

            header.append(icon, title);

            // Unlock date
            const date = document.createElement("p");
            date.className = "capsule-date";

            date.textContent =
                "Unlock date: " + formatDate(capsule.unlockDate);

            // Content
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

            // Delete button
            const deleteButton = document.createElement("button");

            deleteButton.className = "capsule-delete-btn";
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteCapsule(capsule.id);
            });

            card.append(
                header,
                date,
                content,
                deleteButton
            );

            capsuleList.appendChild(card);

        });
    }

    // =====================================
    // EVENT LISTENERS
    // =====================================

    sealButton.addEventListener("click", createCapsule);

    // =====================================
    // INITIAL DISPLAY
    // =====================================

    renderCapsules();

});
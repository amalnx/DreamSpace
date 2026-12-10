// ==============================
// DREAMSPACE - DREAM GOALS
// ==============================

const goalInput = document.getElementById("goalInput");
const addGoalBtn = document.getElementById("addGoal");
const goalList = document.getElementById("goalList");

const goalProgressText = document.getElementById("goalProgressText");
const goalProgressFill = document.getElementById("goalProgressFill");

let goals = JSON.parse(localStorage.getItem("dreamGoals")) || [];


// SAVE GOALS
function saveGoals() {
    localStorage.setItem("dreamGoals", JSON.stringify(goals));
}


// ADD NEW GOAL
function addGoal() {

    const goalText = goalInput.value.trim();

    if (goalText === "") {
        alert("Please enter your dream goal! ✦");
        return;
    }

    const newGoal = {
        id: Date.now(),
        text: goalText,
        completed: false
    };

    goals.push(newGoal);

    saveGoals();
    renderGoals();

    goalInput.value = "";
    goalInput.focus();
}


// DISPLAY GOALS
function renderGoals() {

    goalList.innerHTML = "";

    if (goals.length === 0) {

        goalList.innerHTML = `
            <div class="empty-goals">
                <span>☾</span>
                <h3>No dreams added yet</h3>
                <p>Start with one little goal today.</p>
            </div>
        `;

    } else {

        goals.forEach(goal => {

            const goalItem = document.createElement("div");

            goalItem.className = "goal-item";

            if (goal.completed) {
                goalItem.classList.add("completed");
            }

            const goalText = document.createElement("span");
            goalText.className = "goal-text";
            goalText.textContent = goal.text;

            const actions = document.createElement("div");
            actions.className = "goal-actions";

            const completeBtn = document.createElement("button");
            completeBtn.className = "goal-complete";
            completeBtn.textContent = goal.completed ? "✓" : "Complete";
            completeBtn.type = "button";
            completeBtn.addEventListener("click", () => toggleGoal(goal.id));

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "goal-delete";
            deleteBtn.textContent = "✕";
            deleteBtn.type = "button";
            deleteBtn.setAttribute("aria-label", "Delete goal");
            deleteBtn.addEventListener("click", () => deleteGoal(goal.id));

            actions.appendChild(completeBtn);
            actions.appendChild(deleteBtn);

            goalItem.appendChild(goalText);
            goalItem.appendChild(actions);

            goalList.appendChild(goalItem);

        });

    }

    updateGoalProgress();
}


// COMPLETE / UNCOMPLETE GOAL
function toggleGoal(id) {

    const goal = goals.find(goal => goal.id === id);

    if (!goal) return;

    goal.completed = !goal.completed;

    saveGoals();
    renderGoals();

}


// DELETE GOAL
function deleteGoal(id) {

    if (!confirm("Are you sure you want to delete this goal?")) {
        return;
    }

    goals = goals.filter(goal => goal.id !== id);

    saveGoals();
    renderGoals();

}


// UPDATE PROGRESS
function updateGoalProgress() {

    const totalGoals = goals.length;

    const completedGoals = goals.filter(goal => goal.completed).length;

    const percentage = totalGoals === 0
        ? 0
        : Math.round((completedGoals / totalGoals) * 100);

    goalProgressText.textContent = `${percentage}% completed`;

    goalProgressFill.style.width = `${percentage}%`;

}


// EVENT LISTENERS
addGoalBtn.addEventListener("click", addGoal);

goalInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addGoal();
    }

});


// INITIALIZE
renderGoals();
let protectedPages = [
    "dashboard.html",
    "workouts.html",
    "exercise.html"
];

let currentPage = window.location.pathname.split("/").pop();

if (protectedPages.includes(currentPage) &&
    sessionStorage.getItem("loggedIn") !== "true") {

    window.location.href = "login.html";
}
let exercises = {
    "FULL BODY": ["Squats", "Push Ups", "Lunges", "Plank"],
    "CHEST": ["Push Ups", "Knee Push Ups", "Chest Fly", "Incline Push Ups"],
    "LEGS": ["Squats", "Lunges", "Calf Raises", "Glute Bridges"],
    "BACK": ["Superman", "Bodyweight Rows", "Reverse Snow Angels"],
    "SHOULDERS": ["Arm Circles", "Shoulder Press", "Lateral Raises"],
    "ARMS": ["Bicep Curls", "Tricep Dips", "Hammer Curls"],
    "CORE": ["Plank", "Crunches", "Dead Bug", "Bird Dog"],
    "CARDIO": ["Marching", "Jumping Jacks", "Step Touch", "High Knees"]
};

let exerciseInfo = {
    "Squats": {
        instructions: "Stand comfortably with feet apart. Bend your knees and hips with control, then return to standing.",
        mistakes: "Avoid rushing, losing balance or forcing a movement.",
        video: "https://www.youtube.com/embed/g_CttGc-_2E",
        note: "General beginner workout video. Squat demonstration is included."
    },
    "Push Ups": {
        instructions: "Place your hands on a stable surface, keep your body aligned and bend your elbows comfortably before returning.",
        mistakes: "Avoid letting your hips sag or rushing the movement.",
        video: "https://www.youtube.com/embed/g_CttGc-_2E",
        note: "General beginner workout video. Push-up variations are included."
    },
    "Lunges": {
        instructions: "Stand comfortably, step one foot forward or backward and bend your knees within a comfortable range.",
        mistakes: "Avoid losing balance or forcing your knee movement.",
        video: "https://www.youtube.com/embed/g_CttGc-_2E",
        note: "General beginner workout video. Lunge variations are included."
    },
    "Plank": {
        instructions: "Place your forearms on a stable surface and maintain a comfortable, straight body position.",
        mistakes: "Avoid holding your breath or letting your hips drop.",
        video: "https://www.youtube.com/embed/g_CttGc-_2E",
        note: "General beginner workout video. Core exercises are included."
    }
};

function logout() {
    sessionStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

function openWorkout(category) {
    localStorage.setItem("selectedWorkout", category);
    window.location.href = "workouts.html";
}

function openExercise(exercise) {
    localStorage.setItem("selectedExercise", exercise);
    window.location.href = "exercise.html";
}

let signupForm = document.getElementById("signup-form");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("signup-message").innerText =
            "Demo registration complete. Please continue to Login.";

        setTimeout(function() {
            window.location.href = "login.html";
        }, 1200);
    });
}

let loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let email = document.getElementById("login-email").value;

        sessionStorage.setItem("loggedIn", "true");
        sessionStorage.setItem("currentUser", email.trim().toLowerCase());

        window.location.href = "dashboard.html";
    });
}

let workoutCards = document.querySelectorAll("[data-category]");

workoutCards.forEach(function(card) {
    card.addEventListener("click", function() {
        openWorkout(card.dataset.category);
    });
});

let search = document.getElementById("workout-search");

if (search) {
    search.addEventListener("input", function() {
        let value = search.value.toLowerCase();

        workoutCards.forEach(function(card) {
            let category = card.dataset.category.toLowerCase();
            card.style.display = category.includes(value) ? "block" : "none";
        });
    });
}

let exerciseImages = {
    "Squats": "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600",
    "Push Ups": "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600",
    "Knee Push Ups": "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600",
    "Chest Fly": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
    "Incline Push Ups": "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600",
    "Lunges": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600",
    "Calf Raises": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
    "Glute Bridges": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600",
    "Superman": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
    "Bodyweight Rows": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
    "Reverse Snow Angels": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
    "Arm Circles": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600",
    "Shoulder Press": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600",
    "Lateral Raises": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600",
    "Bicep Curls": "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=600",
    "Tricep Dips": "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=600",
    "Hammer Curls": "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=600",
    "Plank": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "Crunches": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "Dead Bug": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "Bird Dog": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "Marching": "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600",
    "Jumping Jacks": "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600",
    "Step Touch": "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600",
    "High Knees": "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600"
};

let exerciseList = document.getElementById("exercise-list");

if (exerciseList) {
    let category = localStorage.getItem("selectedWorkout") || "FULL BODY";

    document.getElementById("workout-title").innerText = category + " WORKOUT";

    exercises[category].forEach(function(exercise) {
        let card = document.createElement("div");

        card.className = "exercise-card";

        card.innerHTML = `
            <img src="${exerciseImages[exercise]}" alt="${exercise}">
            <h3>${exercise}</h3>
            <p>VIEW TUTORIAL</p>
        `;

        card.addEventListener("click", function() {
            openExercise(exercise);
        });

        exerciseList.appendChild(card);
    });
}
let exerciseTitle = document.getElementById("exercise-title");

if (exerciseTitle) {
    let selected = localStorage.getItem("selectedExercise") || "Squats";
    let details = exerciseInfo[selected];

    exerciseTitle.innerText = selected.toUpperCase();

    if (details) {
        document.getElementById("exercise-instructions").innerText =
            details.instructions;

        document.getElementById("exercise-mistakes").innerText =
            details.mistakes;

        document.getElementById("tutorial-video").src = details.video;

        document.getElementById("video-note").innerText = details.note;
    } else {
        document.getElementById("exercise-instructions").innerText =
            "Follow a suitable demonstration and use comfortable movements.";

        document.getElementById("exercise-mistakes").innerText =
            "Avoid rushing or forcing movements.";

        document.getElementById("tutorial-video").src =
            "https://www.youtube.com/embed/g_CttGc-_2E";

        document.getElementById("video-note").innerText =
            "General beginner workout demonstration.";
    }
}

function completeExercise() {
    let user = sessionStorage.getItem("currentUser");

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    let key = "completedCount_" + user;

    let count = Number(localStorage.getItem(key) || 0);

    count++;

    localStorage.setItem(key, count);

    document.getElementById("completion-message").innerText =
        "Exercise marked as completed!";
}
let completedCount = document.getElementById("completed-count");

if (completedCount) {
    let user = sessionStorage.getItem("currentUser");
    let key = "completedCount_" + user;

    completedCount.innerText =
        localStorage.getItem(key) || 0;
}

let seconds = 0;
let timerInterval = null;

function updateTimer() {
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = seconds % 60;

    document.getElementById("timer").innerText =
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {
        seconds++;
        updateTimer();
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    seconds = 0;
    updateTimer();
}

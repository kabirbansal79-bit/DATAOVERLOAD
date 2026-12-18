(function () {
    const storageKey = "isuMissionDeadline";
    const durationMs = 20 * 60 * 1000;
    const timerPages = [
        "homemission.html",
        "newdehli.html",
        "dubai.html",
        "riodejaneiro.html",
        "newyork.html",
        "calgary.html",
        "athens.html",
        "glasgow.html",
        "entercode.html"
    ];
    const unlockKeys = [
        "isuDubaiUnlocked",
        "isuRioUnlocked",
        "isuNewYorkUnlocked",
        "isuCalgaryUnlocked",
        "isuAthensUnlocked",
        "isuGlasgowUnlocked"
    ];
    const currentPage = window.location.pathname.split("/").pop().toLowerCase();
    const timerEnabled = timerPages.includes(currentPage);
    let intervalId;
    let isExpiring = false;

    function getTimerElement() {
        let timer = document.getElementById("missionTimer");

        if (!timer) {
            timer = document.createElement("div");
            timer.id = "missionTimer";
            timer.setAttribute("role", "timer");
            timer.setAttribute("aria-label", "Mission time remaining");
            timer.style.cssText = [
                "position:fixed",
                "bottom:16px",
                "right:16px",
                "z-index:10000",
                "padding:10px 14px",
                "color:#fff",
                "background:rgba(12,28,45,.96)",
                "border:1px solid #79a9c4",
                "border-radius:8px",
                "font:600 16px Arial,sans-serif",
                "box-shadow:0 3px 12px rgba(0,0,0,.4)"
            ].join(";");
            document.body.appendChild(timer);
        }

        return timer;
    }

    function updateTimer() {
        const deadline = Number(localStorage.getItem(storageKey));
        if (!Number.isFinite(deadline) || deadline <= 0) {
            return;
        }

        const remainingSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        if (remainingSeconds === 0) {
            expireMission();
            return;
        }

        const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
        const seconds = String(remainingSeconds % 60).padStart(2, "0");
        const timer = getTimerElement();

        timer.textContent = "Time remaining: " + minutes + ":" + seconds;
        timer.style.borderColor = remainingSeconds <= 60 ? "#ff7070" : "#79a9c4";
    }
    function expireMission() {
        if (isExpiring) {
            return;
        }

        isExpiring = true;
        if (intervalId !== undefined) {
            window.clearInterval(intervalId);
            intervalId = undefined;
        }

        localStorage.removeItem(storageKey);
        unlockKeys.forEach(function (key) {
            localStorage.removeItem(key);
        });
        window.location.replace("index.html");
    }

    function showTimer() {
        if (!timerEnabled || !localStorage.getItem(storageKey)) {
            return;
        }

        updateTimer();
        if (localStorage.getItem(storageKey) && intervalId === undefined) {
            intervalId = window.setInterval(updateTimer, 1000);
        }
    }

    window.startMissionTimer = function () {
        unlockKeys.forEach(function (key) {
            localStorage.removeItem(key);
        });
        localStorage.setItem(storageKey, String(Date.now() + durationMs));

        if (intervalId !== undefined) {
            window.clearInterval(intervalId);
            intervalId = undefined;
        }

        if (timerEnabled) {
            showTimer();
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", showTimer);
    } else {
        showTimer();
    }
})();

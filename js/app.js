
document.addEventListener("DOMContentLoaded", function () {

    const page = document.body.dataset.page;

    if (page !== "stopwatch") return;

    const startBtn = document.getElementById("startBtn");
    const lapBtn = document.getElementById("lapBtn");
    const resetBtn = document.getElementById("resetBtn");

    document.addEventListener("keydown", function (event) {

        if (
            event.target.tagName === "INPUT" ||
            event.target.tagName === "TEXTAREA" ||
            event.target.isContentEditable
        ) {
            return;
        }

        // Space = Start / Pause / Resume
        if (event.code === "Space") {
            event.preventDefault();
            startBtn?.click();
        }

        // R = Reset
        if (event.key.toLowerCase() === "r") {
            event.preventDefault();
            resetBtn?.click();
        }

        // L = Lap
        if (event.key.toLowerCase() === "l") {
            event.preventDefault();
            lapBtn?.click();
        }

    });

    console.log("Stopwatch keyboard shortcuts loaded!");

});

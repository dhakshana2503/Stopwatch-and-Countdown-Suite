
const UI = {

    // Format time as mm:ss.cs
    formatTime(milliseconds) {
        const ms = Math.max(0, Math.floor(milliseconds));

        const minutes = Math.floor(ms / 60000);
        const seconds = Math.floor(ms / 1000) % 60;
        const centiseconds = Math.floor(ms / 10) % 100;

        return (
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0") + "." +
            String(centiseconds).padStart(2, "0")
        );
    },

    // Format time as mm:ss
    formatShort(milliseconds) {
        const seconds = Math.ceil(milliseconds / 1000);
        const minutes = Math.floor(seconds / 60);
        const remaining = seconds % 60;

        return (
            String(minutes).padStart(2, "0") + ":" +
            String(remaining).padStart(2, "0")
        );
    },

    // Display lap records
    renderLaps(laps) {
        const list = document.getElementById("lapList");

        if (!list) return;

        list.replaceChildren();

        if (laps.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No laps recorded yet.";
            list.appendChild(message);
            return;
        }

        const times = laps.map(item => item.lap);
        const fastest = Math.min(...times);
        const slowest = Math.max(...times);

        [...laps].reverse().forEach(item => {

            const row = document.createElement("div");
            row.className = "lap-row";

            if (item.lap === fastest) {
                row.classList.add("best");
            }

            if (item.lap === slowest && fastest !== slowest) {
                row.classList.add("worst");
            }

            const number = document.createElement("span");
            number.textContent = `Lap ${item.n}`;

            const lap = document.createElement("span");
            lap.textContent = this.formatTime(item.lap);

            const total = document.createElement("span");
            total.textContent = this.formatTime(item.total);

            row.append(number, lap, total);
            list.appendChild(row);
        });
    },

    // Display lap statistics
    updateStats(laps) {
        const count = document.getElementById("lapCount");
        if (!count) return;

        count.textContent = laps.length;

        if (laps.length === 0) {
            ["fastest", "slowest", "average"].forEach(id => {
                document.getElementById(id).textContent = "--";
            });
            return;
        }

        const times = laps.map(item => item.lap);

        const fastest = Math.min(...times);
        const slowest = Math.max(...times);

        const average =
            times.reduce((sum, value) => sum + value, 0) /
            times.length;

        document.getElementById("fastest").textContent =
            this.formatTime(fastest);

        document.getElementById("slowest").textContent =
            this.formatTime(slowest);

        document.getElementById("average").textContent =
            this.formatTime(average);
    },

    // Show alarm
    showAlarm(message = "Your timer has finished.") {
        const overlay = document.getElementById("alarmOverlay");

        if (!overlay) return;

        const paragraph = overlay.querySelector("p");
        if (paragraph) paragraph.textContent = message;

        overlay.hidden = false;
    },

    // Hide alarm
    hideAlarm() {
        const overlay = document.getElementById("alarmOverlay");

        if (overlay) overlay.hidden = true;
    },

    // Announce status
    announce(message) {
        const live = document.getElementById("liveMessage");

        if (live) live.textContent = message;
    },

    // Update document title
    updateTitle(title) {
        document.title = title;
    }
};

const clock = document.getElementById("clock");
const timezoneSelect = document.getElementById("timezone");

function updateClock() {
    const now = new Date();
    const timezone = timezoneSelect.value;

    let timeString;

    if (timezone === "local") {
        timeString = now.toLocaleTimeString([], {hour12: true});
    } else {
        timeString = now.toLocaleTimeString("en-US", {
            timeZone: timezone,
            hour12: true
        });
    }

    clock.textContent = timeString;
}

// Update every second
setInterval(updateClock, 1000);

// Initial call
updateClock();

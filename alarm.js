const { exec } = require("child_process");

const alarmTime = process.argv[2];   // "HH:MM"
const volume = parseInt(process.argv[3]); // 0–100

if (!alarmTime || isNaN(volume)) {
    console.log("Usage: node alarm.js HH:MM volume%");
    process.exit(1);
}

function setVolume(percent) {
    const value = Math.floor(percent * 655.35);
    exec(`nircmd.exe setsysvolume ${value}`);
}

console.log("Alarm set for", alarmTime);

setInterval(() => {
    const now = new Date();
    const current = now.toTimeString().slice(0,5);

    if (current === alarmTime) {
        console.log("Triggering volume change");
        setVolume(volume);
        process.exit(0);
    }
}, 1000);

// MQTT Broker over WebSocket
const broker = "wss://broker.hivemq.com:8884/mqtt";

// Topics
const topicTemp = "eshwari/room/temperature";
const topicLight = "eshwari/room/light";
const topicMotion = "eshwari/room/motion";
const topicMode = "eshwari/room/control/mode";

// Connect MQTT
const client = mqtt.connect(broker);

client.on("connect", () => {
    console.log("Dashboard connected to MQTT broker");
    client.subscribe([topicTemp, topicLight, topicMotion, topicMode]);
});

client.on("error", (err) => {
    console.log("MQTT Error:", err);
});

// Receive MQTT Messages
client.on("message", (topic, message) => {
    const msg = message.toString();

    if (topic === topicTemp) {
        document.getElementById("temp").innerText = msg;
    }

    if (topic === topicLight) {
        document.getElementById("light").innerText = msg;
    }

    if (topic === topicMotion) {
        document.getElementById("motion").innerText = msg;
    }

    if (topic === topicMode) {
        setRoomMode(msg);
    }
});

// 🌙 Room Mode + Sound Control
function setRoomMode(mode) {
    const room = document.getElementById("room");
    const modeText = document.getElementById("mode");

    room.className = "room " + mode;
    modeText.innerText = "Mode: " + mode.toUpperCase();

    playSound(mode);
}

// 🎧 Stop all sounds
function stopAllSounds() {
    const sounds = ["sound-rain", "sound-party", "sound-night", "sound-neutral"];
    sounds.forEach(id => {
        const s = document.getElementById(id);
        s.pause();
        s.currentTime = 0;
    });
}

// 🎵 Play sound based on mode
function playSound(mode) {
    stopAllSounds();

    if (mode === "calm") {
        document.getElementById("sound-rain").play();
    }

    if (mode === "party") {
        document.getElementById("sound-party").play();
    }

    if (mode === "rest") {
        document.getElementById("sound-night").play();
    }

    if (mode === "neutral") {
        document.getElementById("sound-neutral").play();
    }
}

// Default mode
setRoomMode("neutral");

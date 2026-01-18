// MQTT broker
const brokerChat = "ws://test.mosquitto.org:8080/mqtt";
const topicModeChat = "eshwari/room/control/mode";


const chatClient = mqtt.connect(brokerChat);

chatClient.on("connect", () => {
    console.log("Chatbot connected to MQTT");
});

// Chat UI
const chatBox = document.getElementById("chat-box");

function addMessage(sender, text) {
    const msg = document.createElement("p");
    msg.innerHTML = "<b>" + sender + ":</b> " + text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById("user-input");
    const userText = input.value.trim();
    if (userText === "") return;

    addMessage("You", userText);

    const response = getBotResponse(userText.toLowerCase());
    addMessage("Aurora", response.text);

    // Publish room mode
    chatClient.publish(topicModeChat, response.mode);


    input.value = "";
}

// Mood logic
function getBotResponse(text) {

    if (text.includes("stress") || text.includes("anxious") || text.includes("sad")) {
        return {
            text: "I’ll calm the room for you. Soft ambience activated.",
            mode: "calm"
        };
    }

    if (text.includes("happy") || text.includes("excited")) {
        return {
            text: "Let’s celebrate. Party mode on!",
            mode: "party"
        };
    }

    if (text.includes("tired") || text.includes("sleep")) {
        return {
            text: "Rest mode activated. Warm relaxing ambience.",
            mode: "rest"
        };
    }

    if (text.includes("focus") || text.includes("study")) {
        return {
            text: "Focus mode set. Stay sharp.",
            mode: "neutral"
        };
    }

    return {
        text: "Tell me if you're happy, stressed, tired, or want to focus.",
        mode: "neutral"
    };
}

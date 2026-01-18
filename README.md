# 🌌 Aurora Room – Mood-Aware Smart Space (IoT Simulation)

## 📖 Project Overview

Aurora Room is a no-hardware IoT simulation project that creates a mood-responsive smart environment using MQTT publish–subscribe architecture.

Virtual sensors generate real-time room data.  
A web dashboard visualizes the environment.  
A chatbot assistant understands user mood and adjusts the room ambience accordingly.

This project demonstrates a complete IoT workflow without requiring physical hardware.

---

## ✨ Key Features

• Virtual IoT sensors (Temperature, Light, Motion)  
• Real-time MQTT data streaming  
• Live interactive dashboard  
• Integrated chatbot assistant  
• Mood-based animated room backgrounds  
• Ambient soundscapes for each mode  
• Manual sound stop control  
• Fully software-based IoT simulation  

---

## 🧠 System Architecture

Virtual Sensors (Python Publisher)  
→ MQTT Broker (Mosquitto Public Server)  
→ Aurora Room Dashboard (Web Subscriber)  
→ Chatbot Assistant (Publishes Room Control)  
→ Environment Reacts in Real Time

---

## 📂 Folder Structure

aurora-room/  
│  
├── publisher/  
│   └── sensor_publisher.py  
│  
├── dashboard/  
│   ├── index.html  
│   ├── style.css  
│   ├── dashboard.js  
│   └── chat.js  
│  
├── assets/  
│   └── sounds/  
│       ├── rain.mp3  
│       ├── coffee.mp3  
│       ├── ocean.mp3  
│       └── horizon.mp3  
│  
└── README.md  

---

## ⚙️ Technologies Used

• Python 3  
• paho-mqtt library  
• MQTT protocol  
• Mosquitto public broker  
• HTML, CSS, JavaScript  
• WebSockets  
• VS Code + Live Server  

---

## 🚀 How to Run the Project

### 1. Install MQTT Library
py -m pip install paho-mqtt

### 2. Run Virtual Sensor Publisher
cd publisher  
py sensor_publisher.py

Live sensor values will appear in the terminal.

---

### 3. Open Dashboard
Open dashboard/index.html using Live Server in VS Code.

---

### 4. Use Aurora Assistant
Type messages such as:

• I feel stressed  
• I am happy  
• I am tired  
• focus mode  

The room will automatically:

• Change animated background  
• Play matching ambient sound  
• Update room mode text  

---

### 5. Stop Sound
Use the Stop Sound button to mute ambience manually.

---

## 🎨 Mood Mode Mapping

User Mood Input        → Room Mode → Background Animation → Sound  
stressed / sad         → Calm      → Flowing blue waves    → Rain  
happy / excited       → Party     → Neon color waves      → Cafe ambience  
tired / sleep         → Rest      → Night glow motion     → Ocean  
focus / study         → Neutral   → Sunrise flow          → Horizon  

---

## 💡 Project Highlights

• Demonstrates MQTT Publish / Subscribe model  
• Simulates real-time IoT data flow  
• Integrates human interaction with IoT  
• Combines UI, IoT, and chatbot concepts  
• No physical sensors required  
• Easily extendable to real hardware in future  

---

## 🔮 Future Enhancements

• Database storage for sensor history  
• Real AI-based chatbot integration  
• Mobile responsive interface  
• ESP32 hardware sensor replacement  

---

## 🎧 Sound Credits

Ambient sounds used are free-to-use resources from independent sound creators under free-use licenses.

---

## 🏁 Conclusion

Aurora Room successfully simulates a smart IoT environment where human emotions interact with a digital space in real time using MQTT architecture — delivering a complete IoT experience without physical hardware.

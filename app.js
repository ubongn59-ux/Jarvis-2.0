const status = document.getElementById("status");
const transcript = document.getElementById("transcript");
const micButton = document.getElementById("micButton");
const stopButton = document.getElementById("stopButton");
const assistant = document.querySelector(".assistant");

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

let recognition;
let speaking = false;

function setState(state, message) {
    assistant.classList.remove(
        "listening", "speaking"
    );

    if (state) assistant.classList.add(state);

    status.textContent = message;
}

function speak(message) {

    window.speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(message);

    voice.lang = "en-GB";
    voice.rate = 0.92;
    voice.pitch = 0.88;

    voice.onstart = () => {
        speaking = true;
        setState("speaking", "Speaking, Sir.");
        stopButton.hidden = false;
    };

    voice.onend = () => {
        speaking = false;
        stopButton.hidden = true;
        setState("", "Standing by for your command.");
    };

    window.speechSynthesis.speak(voice);
}

function listen() {

    if (!SpeechRecognition) {
        status.textContent =
        "Please use Google Chrome for voice recognition.";
        return;
    }

    recognition = new SpeechRecognition();

    recognition.lang = "en-GB";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        setState("listening", "Listening, Sir...");
        transcript.textContent = "I'm listening.";
    };

    recognition.onresult = event => {

        const command =
        event.results[0][0].transcript;

        transcript.textContent = command;

        processCommand(command);
    };

    recognition.onerror = event => {
        setState("", "Microphone error: " + event.error);
    };

    recognition.onend = () => {
        assistant.classList.remove("listening");
    };

    try {
        recognition.start();
    } catch (error) {
        setState("", "Please try again, Sir.");
    }
}

function processCommand(command) {

    const text = command.toLowerCase();

    if (text.includes("hello")) {

        speak("Good day, Sir. How may I assist you?");

    } else if (text.includes("your name")) {

        speak("I am JARVIS, your personal AI assistant.");

    } else if (text.includes("time")) {

        speak("The current time is " +
        new Date().toLocaleTimeString("en-GB"));

    } else if (text.includes("date")) {

        speak("Today is " +
        new Date().toDateString());

    } else {

        speak("I have received your command, Sir. " +
        "My advanced intelligence connection is being prepared.");

    }
}

micButton.addEventListener("click", () => {
    window.speechSynthesis.cancel();
    listen();
});

stopButton.addEventListener("click", () => {
    window.speechSynthesis.cancel();
    speaking = false;
    stopButton.hidden = true;
    setState("", "Standing by, Sir.");
});

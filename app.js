const status = document.getElementById("status");

const transcript =
document.getElementById("transcript");

const micButton =
document.getElementById("micButton");

const stopButton =
document.getElementById("stopButton");

const orb =
document.querySelector(".orb-container");

const Recognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

let recognition;

function speak(message) {

    window.speechSynthesis.cancel();

    const speech =
    new SpeechSynthesisUtterance(message);

    speech.lang = "en-GB";
    speech.rate = 0.92;
    speech.pitch = 0.88;

    speech.onstart = () => {
        status.textContent = "Speaking, Sir.";
        stopButton.hidden = false;
    };

    speech.onend = () => {
        status.textContent =
        "Standing by for your command.";

        stopButton.hidden = true;
        orb.classList.remove("listening");
    };

    window.speechSynthesis.speak(speech);
}

function listen() {

    if (!Recognition) {
        status.textContent =
        "Speech recognition unavailable. Use Chrome.";

        return;
    }

    recognition = new Recognition();

    recognition.lang = "en-GB";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {

        status.textContent =
        "Listening, Sir...";

        orb.classList.add("listening");
    };

    recognition.onresult = (event) => {

        const command =
        event.results[0][0].transcript;

        transcript.textContent = command;

        processCommand(command);
    };

    recognition.onerror = () => {

        status.textContent =
        "I couldn't hear that clearly, Sir.";

        orb.classList.remove("listening");
    };

    recognition.onend = () => {
        orb.classList.remove("listening");
    };

    recognition.start();
}

function processCommand(command) {

    const text = command.toLowerCase();

    if (text.includes("hello")) {

        speak("Good day, Sir. How may I assist you?");

    }

    else if (text.includes("your name")) {

        speak("I am JARVIS, your personal AI assistant.");

    }

    else if (text.includes("time")) {

        const time =
        new Date().toLocaleTimeString("en-GB");

        speak("The current time is " + time);

    }

    else if (text.includes("date")) {

        const date =
        new Date().toDateString();

        speak("Today is " + date);

    }

    else if (text.includes("stop")) {

        window.speechSynthesis.cancel();

        speak("Certainly, Sir.");

    }

    else {

        speak(
        "I have received your command, Sir. " +
        "My advanced intelligence connection is not yet configured."
        );

    }
}

micButton.addEventListener("click", () => {

    window.speechSynthesis.cancel();

    listen();

});

stopButton.addEventListener("click", () => {

    window.speechSynthesis.cancel();

    stopButton.hidden = true;

    status.textContent =
    "Standing by for your command.";

});

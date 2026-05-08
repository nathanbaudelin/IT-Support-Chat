const chat = document.getElementById("chat");
const input = document.getElementById("messageInput");
const button = document.getElementById("sendButton");

marked.setOptions({
    breaks: true,
    gfm: true
});

async function sendMessage() {

    const message = input.value.trim();

    if (!message) return;

    addMessage(message, "user-message");

    input.value = "";

    const thinkingMessage = addMessage(
        "The AI is thinking...",
        "thinking"
    );

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        thinkingMessage.remove();

        addMessage(data.response, "ai-message");

    } catch (error) {

        thinkingMessage.remove();

        addMessage(
            "Error communicating with AI.",
            "ai-message"
        );

        console.error(error);
    }
}

function addMessage(text, className) {

    const div = document.createElement("div");

    div.classList.add("message");
    div.classList.add(className);

    div.innerHTML = marked.parse(text);

    chat.appendChild(div);

    chat.scrollTop = chat.scrollHeight;

    return div;
}

button.addEventListener("click", sendMessage);

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});
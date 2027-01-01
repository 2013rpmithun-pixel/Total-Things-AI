
/* TOTAL THINGS TITAN AI
   Chat Interface v1.2
   Total Things Digital
*/

const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");
const sendButton = chatForm.querySelector('button[type="submit"]');

let isProcessing = false;

// Display a message
function addMessage(message, sender) {
    const messageElement = document.createElement("div");

    messageElement.classList.add("message", sender);
    messageElement.textContent = message;

    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;

    return messageElement;
}

// Temporary demo AI response
function getDemoResponse(message) {
    const text = message.toLowerCase().trim();

    if (/^(hi|hello|hey)\b/.test(text)) {
        return "Hello! Welcome to Total Things Titan AI. How can I help you today?";
    }

    if (text.includes("your name")) {
        return "I am Total Things Titan AI, developed by Total Things Digital.";
    }

    if (text.includes("who created you") || text.includes("who made you")) {
        return "I am a project of Total Things Digital.";
    }

    if (text.includes("what can you do") || text.includes("help")) {
        return "I can help with ideas, learning, business planning, writing and technology. My real AI connection is not activated yet.";
    }

    if (text.includes("business")) {
        return "I can help you explore business ideas, planning, customer service and business automation.";
    }

    if (text.includes("thank")) {
        return "You're welcome! What else can I help you with?";
    }

    if (text.includes("bye")) {
        return "Goodbye! Thank you for using Total Things Titan AI.";
    }

    return "Thanks for your question! I am currently running in demo mode. Real AI integration is our next development step.";
}

// Handle chat submission
chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (isProcessing) return;

    const message = userInput.value.trim();

    if (!message) return;

    isProcessing = true;
    sendButton.disabled = true;

    addMessage(message, "user");

    userInput.value = "";

    const loadingMessage = addMessage(
        "Titan AI is thinking...",
        "ai"
    );

    setTimeout(function() {
        const response = getDemoResponse(message);

        loadingMessage.textContent = response;

        isProcessing = false;
        sendButton.disabled = false;
        userInput.focus();

        chatBox.scrollTop = chatBox.scrollHeight;
    }, 700);
});


/* TOTAL THINGS AI
   Chat Interface
   Total Things Digital
*/

const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// Display a chat message
function addMessage(message, sender) {
    const messageElement = document.createElement("div");

    messageElement.classList.add("message", sender);
    messageElement.textContent = message;

    chatBox.appendChild(messageElement);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Temporary response until we connect a real AI
function getDemoResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to Total Things AI. How can I help you today?";
    }

    if (text.includes("business")) {
        return "I can help you explore business ideas, planning and growth. What would you like to build?";
    }

    if (text.includes("who are you")) {
        return "I am Total Things AI, an AI assistant by Total Things Digital.";
    }

    if (text.includes("total things")) {
        return "Total Things AI is built to bring intelligence, innovation and automation together.";
    }

    return "Thanks for your message! I am currently running in demo mode. Real AI integration is our next major development step.";
}

// Handle submitted messages
chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const message = userInput.value.trim();

    if (!message) return;

    addMessage(message, "user");

    userInput.value = "";

    setTimeout(function() {
        const response = getDemoResponse(message);
        addMessage(response, "ai");
    }, 500);
});

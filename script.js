/* TOTAL THINGS TITAN AI
   Chat Interface v1.1
   Total Things Digital
*/

const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");
const sendButton = chatForm.querySelector('button[type="submit"]');

let isProcessing = false;

// Display a chat message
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
    const text = message.toLowerCase();

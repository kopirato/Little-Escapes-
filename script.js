const OPENAI_API_KEY = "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";

async function fetchAIResponse(prompt) {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{role: "user", content: prompt}]
        })
    });
    const data = await response.json();
    return data.choices[0].message.content;
}

// Load AI Tourism Facts
async function loadFacts() {
    const factsContainer = document.getElementById("facts-container");
    factsContainer.innerHTML = await fetchAIResponse("Give me 3 fun tourism facts about Kisaju and Isinya in Kenya.");
}

// Chatbot
async function sendMessage() {
    const userInput = document.getElementById("userInput");
    const messagesDiv = document.getElementById("messages");
    const userMessage = userInput.value;
    if (!userMessage) return;

    messagesDiv.innerHTML += `<p><strong>You:</strong> ${userMessage}</p>`;
    userInput.value = "";

    const aiReply = await fetchAIResponse(userMessage);
    messagesDiv.innerHTML += `<p><strong>AI:</strong> ${aiReply}</p>`;
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Contact form auto response
document.getElementById("contactForm").addEventListener("submit", async function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;

    const aiResponse = await fetchAIResponse(`Reply politely to a customer named ${name} who sent this message: ${message}`);
    document.getElementById("formResponse").innerText = aiResponse;
});

// Initialize
window.onload = loadFacts;

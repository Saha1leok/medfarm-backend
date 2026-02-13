async function sendMessage() {
    const input = document.getElementById("chatInput");
    const msg = input.value.trim();
    if (!msg) return;

    appendMessage(msg, "user");
    input.value = "";

    try {
        const res = await fetch(`${API_URL}/ai/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${authToken}`
            },
            body: JSON.stringify({ message: msg })
        });

        const data = await res.json();

        if (!res.ok && data.error) {
            appendMessage(`Ошибка: ${data.error}`, "ai");
        } else {
            appendMessage(data.reply || data.message || data.response || "Нет ответа", "ai");
        }

    } catch {
        appendMessage("Ошибка AI сервера", "ai");
    }
}

function appendMessage(text, type) {
    const container = document.getElementById("chatMessages");
    const div = document.createElement("div");
    div.className = `message ${type}`;
    div.textContent = text;
    container.appendChild(div);
}

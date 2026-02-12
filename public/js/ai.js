async function sendMessage() {
    const input = document.getElementById("chatInput");
    const msg = input.value.trim();
    if (!msg) return;

    appendMessage(msg, "user");
    input.value = "";

    try {
        const res = await fetch(`${API_URL}/ai`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${authToken}`
            },
            body: JSON.stringify({ message: msg })
        });

        const data = await res.json();
        appendMessage(data.reply || "Нет ответа", "ai");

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

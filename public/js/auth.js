const authToken = localStorage.getItem("authToken");

function requireAuth() {
    if (!authToken) {
        window.location.href = "/login.html";
    }
}

async function getCurrentUser() {
    const res = await fetch(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${authToken}` }
    });

    if (!res.ok) {
        localStorage.removeItem("authToken");
        window.location.href = "/login.html";
    }

    return await res.json();
}

async function login(email, password) {
    const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error);

    localStorage.setItem("authToken", data.token);
    window.location.href = "/index.html";
}

async function register(user) {
    const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error);

    localStorage.setItem("authToken", data.token);
    window.location.href = "/index.html";
}

function logout() {
    localStorage.removeItem("authToken");
    window.location.href = "/login.html";
}

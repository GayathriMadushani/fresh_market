// SRS 3.1: Simulated Authentication Logic
function handleLogin(provider) {
    console.log(`Authenticating via ${provider}...`);
    
    // In a real app, you would call third-party APIs here [cite: 54]
    // For this prototype, we simulate a successful login
    const userData = {
        name: `${provider} User`,
        method: provider,
        loginTime: new Date().toLocaleString()
    };

    localStorage.setItem("activeUser", JSON.stringify(userData));
    
    // Redirect to the main shop page after "successful" login
    alert(`Successfully logged in with ${provider}!`);
    window.location.href = "index.html";
}

// Check if user is logged in when accessing pages
function protectPage() {
    const user = localStorage.getItem("activeUser");
    if (!user && !window.location.pathname.includes("login.html")) {
        window.location.href = "login.html";
    }
}

// Call this on page load for index.html
if (window.location.pathname.includes("index.html")) {
    protectPage();
}
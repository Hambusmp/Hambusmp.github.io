
// HAMBUSSMP SERVER SETTINGS

// Original IP used only for checking server status
const serverAddress = "45.11.18.121:25955";

// Address displayed on the website and copied by the button
const displayAddress = "Hambusmp.gameshare.pl:25955";

// Minecraft server status API
const apiUrl = `https://api.mcsrvstat.us/3/${encodeURIComponent(serverAddress)}`;


// UPDATE SERVER STATUS

async function updateServerStatus() {
    const statusText = document.getElementById("status-text");
    const playerCount = document.getElementById("player-count");
    const versionElement = document.getElementById("server-version");
    const ipElement = document.getElementById("server-ip");

    // Check if all required HTML elements exist
    if (!statusText || !playerCount || !versionElement || !ipElement) {
        console.error("Server status HTML elements are missing!");
        return;
    }

    // Always display the domain, never the numerical IP
    ipElement.textContent = displayAddress;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        if (data.online === true) {

            // SERVER ONLINE
            statusText.textContent = "Online";
            statusText.style.color = "#7CFC00";

            // Get actual player count and maximum slots from the server
            const onlinePlayers = data.players?.online;
            const maxPlayers = data.players?.max;

            if (
                typeof onlinePlayers === "number" &&
                typeof maxPlayers === "number"
            ) {
                playerCount.textContent =
                    `Players: ${onlinePlayers}/${maxPlayers}`;
            } else {
                playerCount.textContent = "Players: Unavailable";
            }

            // Get actual Minecraft version
            versionElement.textContent =
                `Version: ${data.version || "Unknown"}`;

        } else {

            // SERVER OFFLINE
            statusText.textContent = "Offline";
            statusText.style.color = "#ff4444";

            playerCount.textContent = "Players: --/--";
            versionElement.textContent = "Version: Unknown";
        }

    } catch (error) {

        // API ERROR
        console.error("Server status error:", error);

        statusText.textContent = "Status unavailable";
        statusText.style.color = "#ffaa00";

        playerCount.textContent = "Players: --/--";
        versionElement.textContent = "Version: Unknown";
    }
}


// COPY SERVER IP

async function copyIP() {
    try {
        // Try modern clipboard API
        if (!navigator.clipboard || !window.isSecureContext) {
            throw new Error("Clipboard API unavailable");
        }

        await navigator.clipboard.writeText(displayAddress);

        alert("HambusSMP IP copied!");

    } catch (error) {

        // Fallback for browsers without Clipboard API
        const textarea = document.createElement("textarea");

        textarea.value = displayAddress;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";

        document.body.appendChild(textarea);
        textarea.select();

        const copied = document.execCommand("copy");

        textarea.remove();

        if (copied) {
            alert("HambusSMP IP copied!");
        } else {
            alert("Copy failed. IP: " + displayAddress);
        }
    }
}


// CHECK STATUS WHEN WEBSITE OPENS

updateServerStatus();


// REFRESH STATUS EVERY 60 SECONDS

setInterval(updateServerStatus, 60000);

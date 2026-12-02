
// HAMBUSSMP SERVER SETTINGS

const displayAddress = "Hambusmp.gameshare.pl";

// Use the actual domain players enter in Minecraft
const serverAddress = displayAddress;

const apiUrl = `https://api.mcsrvstat.us/3/${encodeURIComponent(serverAddress)}`;


// UPDATE SERVER STATUS

async function updateServerStatus() {
    const statusText = document.getElementById("status-text");
    const playerCount = document.getElementById("player-count");
    const versionElement = document.getElementById("server-version");
    const ipElement = document.getElementById("server-ip");

    if (!statusText || !playerCount || !versionElement || !ipElement) {
        console.error("Server status HTML elements are missing!");
        return;
    }

    ipElement.textContent = displayAddress;

    try {
        const response = await fetch(apiUrl, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        // Show full API response in browser console for debugging
        console.log("HambusSMP API response:", data);

        if (data.online === true) {
            statusText.textContent = "Online";
            statusText.style.color = "#7CFC00";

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

            versionElement.textContent =
                `Version: ${data.version || "Unknown"}`;

        } else {
            statusText.textContent = "Offline";
            statusText.style.color = "#ff4444";

            playerCount.textContent = "Players: --/--";
            versionElement.textContent = "Version: Unknown";
        }

    } catch (error) {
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
        if (!navigator.clipboard || !window.isSecureContext) {
            throw new Error("Clipboard API unavailable");
        }

        await navigator.clipboard.writeText(displayAddress);
        alert("HambusSMP IP copied!");

    } catch (error) {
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


// REFRESH EVERY 5 MINUTES

setInterval(updateServerStatus, 5 * 60 * 1000);
